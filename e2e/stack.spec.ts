import { expect, test } from '@playwright/test';

test('guest starts a durable chat via Next, Nest and Supabase', async ({ page }) => {
  test.skip(
    !process.env.L5_SUPABASE_URL && !process.env.CI,
    'Requires the isolated Supabase stack',
  );
  expect(process.env.L5_SUPABASE_URL).toMatch(/^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
  test.setTimeout(120_000);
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
  const turns = Array.from({ length: 5 }, (_, i) => 'A' + i + '-' + crypto.randomUUID().slice(0, 8));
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
    await expect(model).toHaveText('DeepSeek Flash');
    const thinking = index % 2 === 1;
    if (thinking) {
      await model.click();
      await page.getByRole('option', { name: 'DeepSeek Pro · 思考' }).click();
    }
    await composer.fill(prompt);
    await page.getByTitle('发送').click();
    const response = await stream;
    expect(response.status()).toBe(201);
    const body: unknown = response.request().postDataJSON();
    if (index === 0) {
      expect(body).not.toHaveProperty('model');
      expect(body).not.toHaveProperty('parentMessageId');
      threadUrl = response.url();
    } else {
      if (thinking) expect(body).toHaveProperty('model', 'deepseek-v4-pro');
      else expect(body).not.toHaveProperty('model');
      expect(response.url()).toBe(threadUrl);
      expect(body).toHaveProperty('parentMessageId', expect.stringMatching(/\S/));
    }
    expect(streams).toHaveLength(index + 1);
    const events = streams[index];
    if (!thinking) expect(events).not.toContain('event: thinking');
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
  const otherThreads = ['B-', 'C-'].map((prefix) => prefix + crypto.randomUUID().slice(0, 8));
  for (const prompt of otherThreads) {
    await page.getByRole('button', { name: '新对话' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(answers).toHaveCount(0);
    await composer.fill(prompt);
    await page.getByTitle('发送').click();
    await expect(answers).toHaveCount(1);
    await expect(page.locator('.acongm-gpt-sidebar__item-title', { hasText: prompt })).toBeVisible();
  }

  const userMessages = page.locator('.acongm-gpt-msg.is-user');
  for (const prompts of [turns, [otherThreads[0]], [otherThreads[1]], turns]) {
    await page.locator('.acongm-gpt-sidebar__item-title', { hasText: prompts[0] }).click();
    await expect(userMessages).toHaveCount(prompts.length);
    await expect(userMessages).toContainText(prompts);
    await expect(answers).toHaveCount(prompts.length);
  }
  for (const index of turns.keys()) {
    const answer = answers.nth(index);
    const reasoning = answer.getByRole('button', { name: '思考过程' });
    if (index % 2 === 1) {
      await reasoning.click();
      await expect(answer).toContainText('Mock thinking:');
    } else {
      await expect(reasoning).toHaveCount(0);
    }
  }
  // The protocol checks above buffer SSE. Observe a live turn before releasing each next chunk.
  await page.unroute('**/messages/stream');
  const advance = async (stage: 'stage' | 'answer' | 'finish') => {
    const response = await page.request.post('http://127.0.0.1:3103/' + stage);
    expect(response.status()).toBe(204);
  };
  await advance('stage');
  await page.getByRole('combobox', { name: 'DeepSeek 模型' }).click();
  await page.getByRole('option', { name: 'DeepSeek Pro · 思考' }).click();
  await composer.fill('Verify incremental rendering');
  await page.getByTitle('发送').click();
  const latest = page.locator('.acongm-gpt-msg.is-assistant').last();
  await expect(latest.getByRole('button', { name: '思考中…' })).toBeVisible({ timeout: 15000 });
  await expect(latest.getByText(/Mock thinking:/)).toBeVisible();
  await expect(latest).not.toContainText('Mock response:');
  const stop = page.getByTitle('停止');
  await expect(stop).toBeVisible();
  await advance('answer');
  const answer = page.getByText('Mock response: staged answer', { exact: true });
  await expect(answer).toBeVisible();
  await expect(stop).toBeVisible();
  await advance('finish');
  await expect(stop).toHaveCount(0);
  await page.reload();
  await expect(answer).toBeVisible({ timeout: 15000 });
  expect(guestSignups).toHaveLength(1);
});
