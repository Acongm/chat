import { expect, test } from '@playwright/test';

test('guest starts a durable chat via Next, Nest and Supabase', async ({ page }) => {
  test.skip(
    !process.env.L5_SUPABASE_URL && !process.env.CI,
    'Requires the isolated Supabase stack',
  );
  expect(process.env.L5_SUPABASE_URL).toMatch(/^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
  const guestSignups: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/auth/v1/signup') && request.method() === 'POST')
      guestSignups.push(request.url());
  });
  await page.goto('/');

  const composer = page.locator('.acongm-gpt-composer__input');
  await expect(composer).toBeEnabled({ timeout: 30000 });
  await expect(page.getByRole('button', { name: '登录', exact: true }).first()).toBeVisible({
    timeout: 15000,
  });
  expect(guestSignups).toHaveLength(0);
  const turns = ['L5 ' + crypto.randomUUID(), 'Follow-up ' + crypto.randomUUID()];
  const answers = page
    .locator('.acongm-gpt-msg.is-assistant')
    .filter({ hasText: 'Mock response:' });
  // Chromium may release the SSE body when the SDK closes the reader at done.
  // Capture the real upstream response before passing it unchanged to the UI.
  const streams: string[] = [];
  await page.route('**/messages/stream', async (route) => {
    const upstream = await route.fetch();
    streams.push(await upstream.text());
    await route.fulfill({ response: upstream });
  });
  let threadUrl: string | undefined;
  for (const [index, prompt] of turns.entries()) {
    const stream = page.waitForResponse((r) => r.url().endsWith('/messages/stream'));
    const model = page.getByRole('combobox', { name: 'DeepSeek 模型' });
    await expect(model).toHaveValue('deepseek-flash');
    if (index === 1) await model.selectOption('deepseek-v4-pro');
    await composer.fill(prompt);
    await page.getByTitle('发送').click();
    const response = await stream;
    expect(response.status()).toBe(201);
    const body: unknown = response.request().postDataJSON();
    if (index === 0) {
      expect(body).toHaveProperty('model', 'deepseek-flash');
      expect(body).not.toHaveProperty('parentMessageId');
      threadUrl = response.url();
    } else {
      expect(body).toHaveProperty('model', 'deepseek-v4-pro');
      expect(response.url()).toBe(threadUrl);
      expect(body).toHaveProperty('parentMessageId', expect.stringMatching(/\S/));
    }
    expect(streams).toHaveLength(index + 1);
    const events = streams[index];
    if (index === 0) expect(events).not.toContain('event: thinking');
    else expect(events).toContain('event: thinking');
    expect(events).toContain('event: persisted');
    expect(events).toContain('event: done');
    expect(events).not.toContain('event: error');
    await expect(answers).toHaveCount(index + 1);
    await expect(answers.last()).toBeVisible();
    await page.reload();
    await expect(composer).toBeEnabled({ timeout: 30000 });
    await expect(page.locator('.acongm-gpt-msg.is-user')).toContainText(turns.slice(0, index + 1));
    await expect(answers).toHaveCount(index + 1);
    await expect(answers.last()).toBeVisible();
  }
  await answers.last().getByRole('button', { name: '思考过程' }).click();
  await expect(answers.last()).toContainText('Mock thinking:');
  await expect(answers.first().getByText('思考过程')).toHaveCount(0);
  expect(guestSignups).toHaveLength(1);
});
