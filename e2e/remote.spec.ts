import { createServer } from 'node:http';
import { test, expect, type Page } from '@playwright/test';
import { checkMobilePanel } from './fixtures/mobile-panel';
import {
  installQualityGateMocks, FIRST_ASSISTANT_REPLY, MOCK_CHAT_ID,
} from './fixtures/mock-quality-gate';

const openRemote = async (page: Page) => {
  // 只模拟宿主的导航协议，清单、容器、分块和 React 工作区均来自本机 Chat 构建。
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(`
    <!doctype html><style>:root {--ac-header-height:56px} body {margin:0} header {height:56px} main {height:calc(100dvh - 56px)}</style>
    <header><button id="toggle">切换</button><button id="pop">返回首页</button><button id="remove">卸载</button></header>
    <main></main>
    <script type="module">
    const { name, metaData } = await (await fetch('http://127.0.0.1:3200/mf/mf-manifest.json')).json();
    const entry = document.createElement('script');
    entry.src = 'http://127.0.0.1:3200/mf/' + metaData.remoteEntry.name;
    await new Promise((resolve, reject) => {
      entry.onload = resolve;
      entry.onerror = reject;
      document.head.append(entry);
    });
    const container = window[name];
    await container.init({});
    const remote = (await container.get('./Module'))();
    const element = document.querySelector('main');
    let state = {project:'chat', localPath:'/', path:'/chat', active:true, theme:'dark'};
    const listeners = new Set();
    const publish = patch => {
      state = { ...state, ...patch };
      element.hidden = !state.active;
      element.dataset.path = state.localPath;
      for (const listener of listeners) listener();
    };
    const bridge = {
      apiBase:'/api/chat',
      getSnapshot: () => state,
      subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn) },
      setHeader: () => () => {},
      open: (localPath, replace) => {
        if (replace) element.dataset.replaced = 'true';
        publish({ localPath });
      },
    };
    document.querySelector('#toggle').onclick = () => publish({active: !state.active, theme: 'light'});
    document.querySelector('#pop').onclick = () => publish({localPath:state.localPath === '/' ? '/t/${MOCK_CHAT_ID}' : '/'});
    document.querySelector('#remove').onclick = () => remote.unmount(element);
    remote.mount(element, {bridge, basename:'/chat', routePrefix:'/chat'});
    </script>
  `);
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw Error('missing host address');
  const host = 'http://127.0.0.1:' + address.port + '/chat';
  try {
    await page.goto(host);
  } finally {
    server.close();
  }
  return host;
};

test('remote can retry unavailable auth and recover without a signed-in user', async ({ page }) => {
  await installQualityGateMocks(page, { apiBase: '/api/chat' });
  let available = false;
  await page.route('**/api/auth/public-config', (route) => route.fulfill({ status: 503, json: {} }));
  await page.route('**/api/auth/session', (route) => available
    ? route.fulfill({ json: { authenticated: false, configured: false, user: null } })
    : route.fulfill({ status: 503, json: {} }));
  const host = await openRemote(page);
  const alert = page.getByRole('alert').filter({ hasText: 'Session request failed' });
  await expect(alert).toBeVisible();
  available = true;
  const session = page.waitForResponse('**/api/auth/session');
  await alert.getByRole('button', { name: '重试' }).press('Enter');
  expect((await session).status()).toBe(200);
  await expect(alert).toHaveCount(0);
  await expect(page.locator('.acongm-gpt-composer__input')).toBeEnabled();
  await expect(page).toHaveURL(host);
});

test('loads the real remote across origins, retains drafts and streams, and restores history', async ({ page }) => {
  let accountModel = 'deepseek-v4-flash';
  await page.setViewportSize({ width: 1280, height: 800 });
  await installQualityGateMocks(page, {
    apiBase: '/api/chat', streamDelayMs: 700, signedIn: true, accountModel: () => accountModel,
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const host = await openRemote(page);
  const composer = page.locator('.acongm-gpt-composer__input');
  await expect(composer).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.locator('header.ac-platform')).toHaveCount(0);
  await expect(page.locator('.acongm-workspace')).toHaveCSS('height', '744px');
  await expect(page.locator('.acongm-workspace__thread')).toHaveCSS('height', '744px');
  await expect(page.locator('.acongm-workspace__thread')).toHaveCSS('top', '0px');
  await expect(page.locator('.acongm-workspace__thread')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.chat-surface')).toHaveAttribute('data-theme', 'dark');
  const toggle = page.locator('#toggle');
  const selector = page.getByRole('combobox', { name: 'DeepSeek 模型' });
  await expect(selector).toHaveText('DeepSeek Flash');
  await toggle.click();
  await expect(composer).toBeHidden();
  accountModel = 'deepseek-v4-pro';
  const settings = page.waitForRequest('**/api/chat/user/settings');
  await toggle.click();
  expect((await settings).method()).toBe('GET');
  await expect(selector).toContainText('DeepSeek Pro');
  await selector.click();
  await page.getByRole('option', { name: 'DeepSeek Flash' }).click();
  await expect(selector).toHaveText('DeepSeek Flash');
  await page.getByText('Agent 配置', { exact: true }).click();
  await expect(page.locator('#chat-default-prompt')).toBeEnabled();
  await composer.fill('draft');
  await toggle.click();
  await expect(composer).toBeHidden();
  await toggle.click();
  await expect(composer).toHaveValue('draft');
  await expect(selector).toHaveText('DeepSeek Flash');
  await expect(page.locator('.chat-surface')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: '添加知识' }).click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByRole('listbox')).toHaveCSS('--ac-header-height', '56px');
  await toggle.click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await toggle.click();
  await composer.focus();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await composer.fill('stream');
  const started = page.waitForRequest('**/api/chat/chats/*/messages/stream');
  await page.getByTitle('发送').click();
  expect((await started).postDataJSON()).toHaveProperty('model', 'deepseek-flash');
  await expect(page.locator('main').first()).toHaveAttribute('data-replaced', 'true');
  await expect(page.locator('main').first()).toHaveAttribute('data-path', '/t/' + MOCK_CHAT_ID);
  await toggle.click();
  await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeAttached();
  await toggle.click();
  await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible();
  await page.getByRole('button', { name: '新对话', exact: true }).click();
  await expect(page.locator('main').first()).toHaveAttribute('data-path', '/');
  await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toHaveCount(0);
  await page.locator('#pop').click();
  await expect(page.getByText(FIRST_ASSISTANT_REPLY)).toBeVisible();
  await expect(page).toHaveURL(host);
  await expect(page.locator('header.ac-platform')).toHaveCount(0);
  await page.setViewportSize({ width: 360, height: 780 });
  await checkMobilePanel(page);
  await page.getByRole('button', { name: '会话', exact: true }).click();
  await expect(page.locator('.acongm-workspace-sheet')).toHaveCSS('height', '724px');
  await expect(page.locator('.chat-surface').getByRole('dialog', { name: '会话' })).toBeVisible();
  await expect(page.locator('body > .acongm-workspace-sheet')).toHaveCount(0);
  await page.locator('#remove').click();
  await expect(page.locator('.chat-surface')).toHaveCount(0);
  expect(errors).toEqual([]);
});
