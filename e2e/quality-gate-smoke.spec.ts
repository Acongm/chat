import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  FIRST_ASSISTANT_REPLY,
  MOCK_CHAT_ID,
  MOCK_USER_ID,
  MOCK_ACCESS_TOKEN,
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
  test('opens a guest composer and loads knowledge and settings only on demand', async ({ page }) => {
    await installQualityGateMocks(page);
    let snapshots = 0;
    let settings = 0;
    await page.route('**/summaries-v1.json', (route) => {
      snapshots += 1;
      return route.fulfill({
        json: { version: 1, files: { '/JavaScript/FirstArticle.mdx': { status: 'success' } } },
      });
    });
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/user/settings') settings += 1;
    });
    const restored = page.waitForResponse(/\/api\/chats(\?|$)/);
    await page.goto('/');

    const composer = await readyComposer(page);
    await expect(composer).toHaveAttribute('placeholder', /有什么可以帮忙的/);
    await expect(page.getByRole('button', { name: '登录' })).toBeVisible();
    await restored;
    await composer.fill('draft');
    expect([snapshots, settings]).toEqual([0, 0]);

    await page.getByRole('button', { name: '添加知识' }).click();
    const article = page.getByRole('option', { name: /FirstArticle/ });
    await expect(article).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toBeHidden();
    await composer.fill('draft @FirstArticle');
    await expect(article).toBeVisible();
    await page.keyboard.press('Escape');
    expect([snapshots, settings]).toEqual([1, 0]);

    const agent = page.getByText('Agent 配置', { exact: true });
    await agent.click();
    const prompt = page.locator('#chat-default-prompt');
    await prompt.fill('unsaved prompt');
    await agent.click();
    await expect(prompt).toBeHidden();
    await agent.click();
    await expect(prompt).toHaveValue('unsaved prompt');
    await expect(composer).toHaveValue('draft @FirstArticle');
    expect([snapshots, settings]).toEqual([1, 1]);
  });

  test('keeps the knowledge menu below the mobile header during keyboard selection', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.setViewportSize({ width: 390, height: 780 });
    const files = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [
      `/JavaScript/Article${String(i + 1).padStart(2, '0')}.mdx`, { status: 'success' },
    ]));
    await page.route('**/summaries-v1.json', (route) => route.fulfill({ json: { version: 1, files } }));
    await page.goto('/');
    const composer = await readyComposer(page);
    await page.getByRole('button', { name: '添加知识' }).click();
    const menu = page.getByRole('listbox', { name: '关联知识' });
    const close = menu.getByRole('button', { name: '关闭' });
    const last = menu.getByRole('option', { name: /Article12/ });
    await expect(last).toBeAttached();
    await expect(menu).toBeInViewport({ ratio: 1 });
    const header = page.locator('header.ac-platform');
    const headerBottom = await header.evaluate((el) => el.getBoundingClientRect().bottom);
    await expect.poll(() => menu.evaluate((el) => el.getBoundingClientRect().top))
      .toBeGreaterThanOrEqual(headerBottom);
    for (let i = 1; i < 12; i++) await page.keyboard.press('ArrowDown');
    await expect(last).toHaveAttribute('aria-selected', 'true');
    await expect(last).toBeInViewport({ ratio: 1 });
    await expect(close).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('ArrowUp');
    await expect(menu.getByRole('option', { name: /Article11/ })).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Enter');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: '移除 Article11' })).toBeVisible();
    await composer.fill('多行草稿\n'.repeat(10) + '@Article');
    const mentions = page.getByRole('listbox', { name: '引用知识' });
    await expect(mentions).toBeInViewport({ ratio: 1 });
    await expect.poll(() => mentions.evaluate((el) => el.getBoundingClientRect().top))
      .toBeGreaterThanOrEqual(headerBottom);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toBeHidden();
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
    await expect(page.locator('.acongm-gpt-md p')).toHaveText(FIRST_ASSISTANT_REPLY);
    await expect(page.getByText('hello quality gate').first()).toBeVisible();
  });

  test('isolates chat styling and follows the host theme', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.goto('/');
    await readyComposer(page);
    const theme = () => page.locator('.acongm-chat-root').evaluate((root) => {
      const hostPanel = document.createElement('div');
      hostPanel.className = 'aui-root workspace-panel';
      document.body.append(hostPanel);
      const hostStyles = getComputedStyle(hostPanel);
      const palette = {
        host: hostStyles.getPropertyValue('--aui-background').trim(),
        layout: hostStyles.display,
        chat: getComputedStyle(root).getPropertyValue('--aui-background').trim(),
      };
      hostPanel.remove();
      return palette;
    });
    await page.getByRole('button', { name: /切换到浅色模式/ }).click();
    const light = await theme();
    expect(light).toMatchObject({ host: '', layout: 'block' });
    expect(light.chat).toBeTruthy();
    await page.getByRole('button', { name: /切换到深色模式/ }).click();
    const dark = await theme();
    expect(dark).toMatchObject({ host: '', layout: 'block' });
    expect(dark.chat).toBeTruthy();
    expect(dark.chat).not.toBe(light.chat);
  });

  test('keeps mobile header actions visible and syncs Chat themes with Shell', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.setViewportSize({ width: 320, height: 740 });
    const shell = 'http://127.0.0.1:8127/';
    // Chromium treats a route.fulfill document as outside the local network.
    await page.context().grantPermissions(['local-network-access'], { origin: shell });
    await page.route(shell, (route) => route.fulfill({
      contentType: 'text/html',
      body: `<body style="margin:0">
        <script>
          addEventListener('message', ({ data, origin, source }) => {
            if (origin !== 'http://127.0.0.1:3200') return;
            if (data.type === 'acongm:hello') {
              source.postMessage({ type: 'acongm:init', theme: 'dark' }, origin);
            }
            if (data.type === 'acongm:theme-changed') document.body.dataset.changed = data.app;
          });
        </script>
        <iframe style="border:0;width:100%;height:100vh" src="http://127.0.0.1:3200/"></iframe>
      </body>`,
    }));
    await page.goto(shell);
    const chat = page.frameLocator('iframe');
    const header = chat.locator('header.ac-platform');
    const project = header.getByRole('combobox', { name: '切换项目，当前Chat' });
    const modes = header.getByRole('group', { name: '主题' });
    const menu = modes.getByRole('button', { name: '主题' });
    await expect(chat.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(menu).toBeInViewport();
    await expect(page.locator('body')).not.toHaveAttribute('data-changed');
    await expect(header).toHaveCSS('height', '56px');
    await expect(header.getByRole('button', { name: '登录' })).toBeInViewport();
    await expect(modes).toBeInViewport({ ratio: 1 });
    await expect(project).toHaveText('');
    await project.click();
    await expect(chat.getByRole('option', { name: '教育' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(project).toBeFocused();
    await menu.click();
    await chat.getByRole('menuitem', { name: '切换到浅色模式' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-changed', 'chat');
    await expect(chat.locator('html')).toHaveAttribute('data-theme', 'light');
    await menu.click();
    await chat.getByRole('menuitem', { name: '切换到跟随系统' }).click();
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(chat.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.setViewportSize({ width: 800, height: 740 });
    await expect(modes.getByRole('button', { name: '切换到跟随系统' })).toHaveAttribute('aria-pressed', 'true');
    await modes.getByRole('button', { name: '切换到深色模式' }).click();
    await expect(modes.getByRole('button', { name: '切换到深色模式' })).toHaveAttribute('aria-pressed', 'true');
  });

  for (const action of ['login', 'logout'] as const) {
    test(`embedded Chat opens ${action} at the top and preserves knowledge`, async ({ page, baseURL }) => {
      await installQualityGateMocks(page);
      if (action === 'logout') {
        const userInfo = { id: MOCK_USER_ID, isAnonymous: false, displayName: 'Quality Gate' };
        await page.route('**/api/auth/session', (route) => route.fulfill({
          json: {
            configured: true, authenticated: true, accessToken: MOCK_ACCESS_TOKEN,
            user: { id: MOCK_USER_ID }, userInfo,
          },
        }));
        await page.route('**/api/user/info', (route) => route.fulfill({
          json: { id: MOCK_USER_ID, userInfo },
        }));
      }
      const shell = 'http://127.0.0.1:8127/';
      const source = new URL('/t/' + MOCK_CHAT_ID + '?module=JavaScript&slug=FirstArticle', baseURL);
      await page.context().grantPermissions(['local-network-access'], { origin: shell });
      await page.route(shell, (route) => route.fulfill({
        contentType: 'text/html',
        body: `<iframe width="1000" height="720" src="${source.href}"></iframe>`,
      }));
      await page.route('https://auth.acongm.com/**', (route) => route.fulfill({ body: 'Auth' }));
      await page.goto(shell);
      const chat = page.frameLocator('iframe');
      if (action === 'login') {
        await chat.getByRole('button', { name: '登录' }).click();
      } else {
        await chat.getByTitle('Quality Gate').click({ timeout: 10_000 });
        await chat.getByRole('menuitem', { name: '退出登录' }).click();
      }
      await page.waitForURL('https://auth.acongm.com/' + action + '?*');
      const destination = new URL(page.url()).searchParams.get('return_to');
      if (!destination) throw new Error('缺少 return_to');
      const target = new URL(destination);
      expect(target.origin).toBe(source.origin);
      expect(target.pathname).toBe(action === 'logout' ? '/' : source.pathname);
      expect(target.searchParams.get('module')).toBe('JavaScript');
      expect(target.searchParams.get('slug')).toBe('FirstArticle');
    });
  }

  test('keeps the Shell header across draft, send and thread restoration', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.setViewportSize({ width: 1280, height: 800 });
    const shell = 'http://127.0.0.1:8127/';
    await page.context().grantPermissions(['local-network-access'], { origin: shell });
    await page.route(shell, (route) => route.fulfill({
      contentType: 'text/html',
      body: `<body style="margin:0">
        <script>
          addEventListener('message', ({ data, origin }) => {
            if (origin !== 'http://127.0.0.1:3200') return;
            if (data.type === 'acongm:hello') document.body.dataset.ready = data.app;
            if (data.type === 'acongm:location') document.body.dataset.path = data.path;
          });
        </script>
        <header style="height:56px"></header>
        <iframe style="display:block;border:0;width:100%;height:calc(100dvh - 56px)"
                src="http://127.0.0.1:3200/"></iframe>
      </body>`,
    }));
    await page.goto(shell);
    const host = page.locator('body');
    const chat = page.frameLocator('iframe');
    const header = chat.locator('header.ac-platform');
    const input = chat.locator('.acongm-gpt-composer__input');
    await expect(host).toHaveAttribute('data-ready', 'chat');
    await expect(header).toBeVisible();
    await input.fill('draft from Chat');
    await page.evaluate(() => window.frames[0].postMessage(
      { type: 'acongm:init', theme: 'system', header: 'host' }, 'http://127.0.0.1:3200',
    ));
    await expect(header).toHaveCount(0);
    await expect(input).toHaveValue('draft from Chat');
    await expect(chat.locator('.acongm-workspace')).toHaveCSS('height', '744px');
    const sidebar = chat.locator('.acongm-workspace__thread');
    await expect(sidebar).toHaveCSS('top', '0px');
    await expect(sidebar).toHaveCSS('height', '744px');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(chat.locator('html')).toHaveAttribute('data-theme', 'dark');
    await chat.getByRole('button', { name: '添加知识' }).click();
    await expect(chat.getByRole('listbox', { name: '关联知识' })).toHaveCSS('--ac-header-height', '0px');
    await page.keyboard.press('Escape');

    const thread = '/t/' + MOCK_CHAT_ID;
    const reply = chat.getByText(FIRST_ASSISTANT_REPLY);
    await chat.getByTitle('发送').click();
    await expect(host).toHaveAttribute('data-path', thread);
    await expect(reply).toBeVisible();
    await sidebar.getByRole('button', { name: '新对话', exact: true }).click();
    await expect(host).toHaveAttribute('data-path', '/');
    await expect(reply).toBeHidden();
    await page.evaluate((path) => window.frames[0].postMessage(
      { type: 'acongm:replace', path }, 'http://127.0.0.1:3200',
    ), thread);
    await expect(host).toHaveAttribute('data-path', thread);
    await expect(reply).toBeVisible();
    await expect(header).toHaveCount(0);
  });

  test('keeps valid source links scoped to their answer across reload', async ({ page }) => {
    const source = { title: 'CSS article', url: 'https://doc.acongm.com/core/css/scss' };
    await installQualityGateMocks(page, {
      firstReplySources: [
        source,
        { ...source, title: 'Duplicate article' },
        { title: 'Unsafe', url: 'javascript:alert(1)' },
      ],
    });
    await page.goto('/');
    await sendPrompt(page, 'show the source');
    const replies = page.locator('.acongm-gpt-msg.is-assistant');
    const link = replies.first().getByRole('link');
    const checkSource = async () => {
      await expect(link).toHaveCount(1);
      await expect(link).toHaveText(source.title);
      await expect(link).toHaveAttribute('href', source.url);
      await expect(replies.first().locator('.acongm-gpt-md p')).toHaveText(FIRST_ASSISTANT_REPLY);
    };
    await checkSource();
    await sendPrompt(page, 'follow-up without sources');
    await expect(replies.last()).toContainText(RELOADED_ASSISTANT_REPLY);
    await expect(replies.last().getByRole('link')).toHaveCount(0);
    await page.reload();
    await expect(replies).toHaveCount(2);
    await checkSource();
    await expect(replies.last().getByRole('link')).toHaveCount(0);
  });

  test('keeps the account default, explicit choice and restored reply models independent', async ({ page }) => {
    await installQualityGateMocks(page, { signedIn: true, accountModel: () => 'deepseek-v4-pro' });
    const requests: string[] = [];
    const settings = Promise.withResolvers<void>();
    await page.route('**/api/user/settings', async (route) => {
      requests.push(route.request().method());
      await settings.promise;
      await route.fallback();
    });
    await page.goto('/');
    await expect.poll(() => requests).toEqual(['GET']);
    const select = page.getByRole('combobox', { name: 'DeepSeek 模型' });
    const replies = page.locator('.acongm-gpt-msg.is-assistant');
    const first = page.waitForRequest('**/messages/stream');
    await sendPrompt(page, 'use account while settings are loading');
    const body = (await first).postDataJSON();
    expect(body).not.toHaveProperty('model');
    expect(body).not.toHaveProperty('enableThinking');
    await expect(replies.first()).toHaveAttribute('data-model', 'deepseek-v4-pro');
    await select.click();
    await page.getByRole('option', { name: 'DeepSeek Flash' }).click();
    const loaded = page.waitForResponse('**/api/user/settings');
    settings.resolve();
    await loaded;
    await expect(select).toHaveText('DeepSeek Flash');
    const second = page.waitForRequest('**/messages/stream');
    await sendPrompt(page, 'explicit flash');
    expect((await second).postDataJSON()).toHaveProperty('model', 'deepseek-flash');
    await expect(replies.last()).toHaveAttribute('data-model', 'deepseek-v4-flash');
    expect(requests).toEqual(['GET']);
    await page.reload();
    await expect(select).toContainText('DeepSeek Pro');
    await expect(replies).toHaveCount(2);
    await expect(replies.first()).toHaveAttribute('data-model', 'deepseek-v4-pro');
    await expect(replies.last()).toHaveAttribute('data-model', 'deepseek-v4-flash');
    await select.click();
    await page.getByRole('option', { name: 'DeepSeek Flash' }).click();
    await page.getByRole('button', { name: '新对话', exact: true }).click();
    await expect(select).toContainText('DeepSeek Pro');
    await expect(replies).toHaveCount(0);
    const next = page.waitForRequest('**/messages/stream');
    await sendPrompt(page, 'use account again');
    expect((await next).postDataJSON()).not.toHaveProperty('model');
    await expect(replies.first()).toHaveAttribute('data-model', 'deepseek-v4-pro');
    expect(requests.every((method) => method === 'GET')).toBe(true);
  });

  test('keeps the composer usable when account preferences fail', async ({ page }) => {
    await installQualityGateMocks(page, { signedIn: true });
    await page.route('**/api/user/settings', (route) => route.fulfill({ status: 503, json: {} }));
    const unavailable = page.waitForResponse('**/api/user/settings');
    await page.goto('/');
    expect((await unavailable).status()).toBe(503);
    const first = page.waitForRequest('**/messages/stream');
    await sendPrompt(page, 'use server default');
    expect((await first).postDataJSON()).not.toHaveProperty('model');
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible();
  });

  test('switches Flash and Pro within the same draft and conversation', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await installQualityGateMocks(page);
    await page.goto('/');
    const input = await readyComposer(page);
    const select = page.getByRole('combobox', { name: 'DeepSeek 模型' });
    await expect(select).toHaveText('DeepSeek Flash');
    const models = ['deepseek-flash', 'deepseek-v4-pro', 'deepseek-flash'];
    let threadUrl: string | undefined;
    for (const [index, model] of models.entries()) {
      const prompt = 'Question ' + index;
      await input.fill(prompt);
      const label = model === 'deepseek-flash' ? 'DeepSeek Flash' : 'DeepSeek Pro · 思考';
      await select.click();
      await page.getByRole('option', { name: label }).click();
      await expect(input).toHaveValue(prompt);
      const sending = page.waitForRequest('**/messages/stream');
      await page.getByTitle('发送').click();
      const sent = await sending;
      threadUrl ??= sent.url();
      expect(sent.url()).toBe(threadUrl);
      expect(sent.postDataJSON()).toMatchObject({ model, content: prompt });
      const replies = page.locator('.acongm-gpt-msg.is-assistant');
      await expect(replies).toHaveCount(index + 1);
      await expect(replies.last()).toContainText(index ? RELOADED_ASSISTANT_REPLY : FIRST_ASSISTANT_REPLY);
      await expect(select).toBeEnabled();
      await expect(select).toHaveText(label);
      await expect(replies.last().getByText('思考中…')).toHaveCount(0);
      const panel = replies.last().getByRole('button', { name: '思考过程' });
      if (model === 'deepseek-v4-pro') {
        await expect(panel).toHaveAttribute('aria-expanded', 'false');
        await panel.click();
        await expect(replies.last()).toContainText('正在分析用户问题…');
      } else {
        await expect(panel).toHaveCount(0);
      }
    }
    const footer = await page.locator('.acongm-gpt-thread__footer').boundingBox();
    const bar = await page.getByRole('navigation', { name: '面板切换' }).boundingBox();
    expect(footer && bar && footer.y >= 0 && footer.y + footer.height <= bar.y + 1).toBe(true);
    await select.click();
    await page.getByRole('option', { name: 'DeepSeek Pro · 思考' }).click();
    await page.getByRole('button', { name: '会话', exact: true }).click();
    await page.getByRole('button', { name: '新对话' }).click();
    await expect(select).toHaveText('DeepSeek Flash');
  });

  test('module page sends the selected model and renders its reasoning', async ({ page }) => {
    await installQualityGateMocks(page);
    await page.goto('/c/JavaScript');
    const model = page.getByRole('combobox', { name: 'DeepSeek 模型' });
    await expect(model).toHaveText('DeepSeek Flash');
    await model.press('Enter');
    const pro = page.getByRole('option', { name: 'DeepSeek Pro · 思考' });
    await expect(pro).toBeVisible();
    await page.keyboard.press('End');
    await expect(pro).toHaveAttribute('data-highlighted');
    await page.keyboard.press('Enter');
    await expect(model).toHaveText('DeepSeek Pro · 思考');
    const sending = page.waitForRequest('**/messages/stream');
    await sendPrompt(page, '分析当前模块');
    const payload = (await sending).postDataJSON();
    expect(payload).toMatchObject({
      model: 'deepseek-v4-pro',
      context: { scope: 'module', moduleKey: 'JavaScript', pagePath: '/JavaScript/README.md' },
    });
    await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible();
    await page.getByRole('button', { name: '思考过程' }).click();
    await expect(page.getByText('正在分析用户问题…')).toBeVisible();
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
    const model = page.getByRole('combobox', { name: 'DeepSeek 模型' });
    await expect(model).toBeDisabled();
    await expect(page.locator('.acongm-gpt-pending')).toBeVisible();
    await page.getByTitle('停止').click();
    await expect(model).toBeEnabled();
    await expect(page.locator('.acongm-gpt-pending')).toHaveCount(0);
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

  test('a failed history load can retry the same URL from the sidebar', async ({ page }) => {
    await installQualityGateMocks(page, { paginatedMessages: true });
    await page.route(
      (url) => url.pathname === '/api/chats/' + MOCK_CHAT_ID,
      (route) => route.fulfill({ status: 503, json: { message: 'history unavailable' } }),
      { times: 1 },
    );
    await page.goto('/t/' + MOCK_CHAT_ID);
    const input = page.locator('.acongm-gpt-composer__input');
    await expect(input).toHaveAttribute('placeholder', 'history unavailable');
    await expect(input).toBeDisabled();
    await page.getByText('分页历史会话', { exact: true }).click();
    await expect(page.getByText('历史消息 240', { exact: true })).toBeVisible();
    await expect(input).toBeEnabled();
  });

  test('loading older history keeps the latest turn and its follow-up', async ({ page }) => {
    await installQualityGateMocks(page, { paginatedMessages: true });
    await page.goto('/t/' + MOCK_CHAT_ID);
    const latest = page.getByText('历史消息 240', { exact: true });
    await expect(latest).toBeVisible();
    await sendPrompt(page, '翻页前的追问');
    const answer = page.getByText(FIRST_ASSISTANT_REPLY, { exact: true });
    await expect(answer).toBeVisible();
    await page.locator('.acongm-gpt-thread__viewport').evaluate((node) => node.scrollTo(0, 0));
    await expect(page.getByText('历史消息 100', { exact: true })).toBeVisible();
    await expect(answer).toHaveCount(1);
    await expect(latest).toHaveCount(1);
    await sendPrompt(page, '翻页后的追问');
    const followUp = page.getByText(RELOADED_ASSISTANT_REPLY, { exact: true });
    await expect(followUp).toBeVisible();
    await page.reload();
    await expect(followUp).toBeVisible();
    await expect(answer).toHaveCount(1);
    await expect(latest).toHaveCount(1);
  });

  test('selecting history navigates once and a late page cannot replace a new draft', async ({ page }) => {
    await installQualityGateMocks(page, { paginatedMessages: true });
    const thread = '/t/' + MOCK_CHAT_ID;
    const detail = '/api/chats/' + MOCK_CHAT_ID;
    let reads = 0;
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === detail && request.method() === 'GET') reads++;
    });
    await page.goto('/');
    await page.getByText('分页历史会话', { exact: true }).click();
    await expect(page).toHaveURL(thread);
    await expect(page.getByText('历史消息 240', { exact: true })).toBeVisible();
    await expect(page.getByText('历史消息 1', { exact: true })).toHaveCount(0);
    expect(reads).toBe(1);

    let release!: () => void;
    const hold = new Promise<void>((resolve) => { release = resolve; });
    const older = (url: URL) => url.pathname === detail + '/messages' && url.searchParams.has('before');
    await page.route(older, async (route) => {
      await hold;
      await route.fallback();
    });
    const pending = page.waitForRequest((request) => older(new URL(request.url())));
    const viewport = page.locator('.acongm-gpt-thread__viewport');
    await viewport.evaluate((node) => node.scrollTo(0, 0));
    await pending;
    await page.getByRole('button', { name: '新对话' }).click();
    await expect(page).toHaveURL('/');
    const draft = await readyComposer(page);
    await draft.fill('new draft');
    const late = page.waitForResponse((response) => older(new URL(response.url())));
    release();
    await late;
    await expect(draft).toHaveValue('new draft');
    await expect(page.getByText(/^历史消息 /)).toHaveCount(0);
    await expect(page.getByText('正在加载更早的消息…')).toHaveCount(0);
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
