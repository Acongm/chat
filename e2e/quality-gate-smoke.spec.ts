import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  FIRST_ASSISTANT_REPLY,
  MOCK_CHAT_ID,
  RELOADED_ASSISTANT_REPLY,
  installQualityGateMocks,
} from './fixtures/mock-quality-gate';

async function readyComposer(page: Page): Promise<Locator> {
  const composer = page.locator('.acongm-gpt-composer__input');
  await expect(composer).toBeVisible({ timeout: 30_000 });
  await expect(composer).toBeEnabled();
  return composer;
}

async function sendPrompt(page: Page, text: string) {
  const composer = await readyComposer(page);
  await composer.fill(text);
  await page.getByTitle('发送').click();
}

test.describe('Platform v2 quality gate browser smoke (#37)', () => {
  test('opens a typable guest composer', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.goto('/');

    const composer = await readyComposer(page);
    await expect(composer).toHaveAttribute('placeholder', /有什么可以帮忙的/);
    await expect(page.getByRole('button', { name: '登录' })).toBeVisible();
  });

  test('creates a chat, sends a message, and renders streamed assistant reply', async ({
    page,
  }) => {
    await installQualityGateMocks(page);
    await page.goto('/');
    await sendPrompt(page, 'hello quality gate');

    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByText('hello quality gate').first()).toBeVisible();
  });

  test('partial text without a done event remains a failed run', async ({ page }) => {
    await installQualityGateMocks(page, { truncated: true });
    await page.goto('/');
    await sendPrompt(page, 'stream truncated');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible();
    await expect(page.locator('.acongm-gpt-msg [role=alert]')).toBeVisible();
  });

  test('can stop an in-flight stream from the composer', async ({ page }) => {
    await installQualityGateMocks(page, { streamDelayMs: 4_000 });
    await page.goto('/');
    await sendPrompt(page, 'please cancel this stream');

    await expect(page.getByTitle('停止')).toBeVisible({ timeout: 10_000 });
    await page.getByTitle('停止').click();
    await expect(page.getByTitle('发送')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toHaveCount(0);
  });

  test('retries a failed assistant run via reload', async ({ page }) => {
    await installQualityGateMocks(page, { failFirstStream: true });
    await page.goto('/');
    await sendPrompt(page, 'this send should fail');

    // After send the composer is empty, so 发送 stays disabled even at rest.
    // Idle means the stop control is gone and the failed assistant turn exists.
    await expect(page.getByTitle('停止')).toHaveCount(0);
    await expect(page.getByTitle('发送')).toBeVisible({ timeout: 30_000 });
    const failedThread = page.locator('.acongm-gpt-msg.is-assistant').first();
    await expect(failedThread).toBeVisible({ timeout: 30_000 });
    await failedThread.hover({ force: true });
    await expect(page.getByTitle('重新生成')).toBeVisible({ timeout: 30_000 });
    await page.getByTitle('重新生成').last().click();
    await expect(page.getByText(RELOADED_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
  });

  test('edits a user message and sends the new branch', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.goto('/');
    await sendPrompt(page, 'original prompt');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });

    const userBubble = page.locator('.acongm-gpt-msg.is-user').first();
    await userBubble.hover();
    await page.getByTitle('编辑').click();
    await page.locator('.acongm-gpt-edit__input').fill('edited prompt');
    await page.locator('.acongm-gpt-edit__send').click();

    await expect(page.getByText(RELOADED_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByText('edited prompt')).toBeVisible();
  });

  test('send, stream done, and hard refresh restore durable history', async ({
    page,
  }) => {
    await installQualityGateMocks(page);
    await page.goto('/');
    await sendPrompt(page, 'durable refresh probe');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByTitle('发送')).toBeVisible({ timeout: 30_000 });
    await expect(page.getByTitle('停止')).toHaveCount(0);

    await page.reload();
    const composer = await readyComposer(page);
    await expect(composer).toBeEnabled();
    await expect(page.getByText('durable refresh probe').first()).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
  });

  test('sidebar list failure does not block composer send', async ({ page }) => {
    await installQualityGateMocks(page, { failSidebarList: true });
    await page.goto('/');

    await expect(page.locator('.acongm-gpt-sidebar__hint.is-error')).toBeVisible({
      timeout: 30_000,
    });
    const composer = await readyComposer(page);
    await expect(composer).toBeEnabled();
    await sendPrompt(page, 'sidebar failed but composer works');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
  });

  test('opening another user’s thread blocks sending without leaking prior user sidebar data', async ({
    page,
  }) => {
    const mocks = await installQualityGateMocks(page);
    await page.goto('/');
    await sendPrompt(page, 'User A secret sidebar title');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible({
      timeout: 30_000,
    });
    await expect(
      page.locator('.acongm-gpt-sidebar__item-title', {
        hasText: 'User A secret sidebar title',
      }),
    ).toBeVisible();

    mocks.switchToUserB();
    await page.reload();
    const composer = page.locator('.acongm-gpt-composer__input');
    await expect(composer).toHaveAttribute('placeholder', 'chat not found');
    await expect(composer).toBeDisabled();
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toHaveCount(0);
    await page.getByRole('button', { name: '新对话' }).click();
    await expect(page).toHaveURL(/\/$/);
    await readyComposer(page);
    await expect(
      page.locator('.acongm-gpt-sidebar__item-title', {
        hasText: 'User A secret sidebar title',
      }),
    ).toHaveCount(0);
  });
});
