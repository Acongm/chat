import { test, expect } from '@playwright/test';
import {
  buildChatV2PageUrl,
  mapDurableBranchToUiMessages,
  normalizeChatSources,
  streamChatReply,
  type ChatRunContext,
  type ChatV2Message,
  startChat,
  loadOlderChatPage,
  projectChatHistory,
  getChatV2,
} from '../src/index';

const source = { title: '网页', url: 'https://example.org/' };
const duplicate = { title: '另一标题', url: 'https://EXAMPLE.ORG' };
const invalid = [
  null, {}, { title: '无链接' }, { url: 'https://example.org/untitled' },
  ...['javascript:alert(1)', 'file:///test', 'https://user:pass@example.org/', '/local', 'http:broken']
    .map((url) => ({ title: '不合法', url })),
];

const fetchBefore = globalThis.fetch;
test.afterEach(() => { globalThis.fetch = fetchBefore; });

function mockStream(events: unknown[]) {
  const payload = events.map((event) => 'data: ' + JSON.stringify(event) + '\n\n').join('');
  const bytes = new TextEncoder().encode(payload);
  const split = bytes.findIndex((byte) => byte >= 128) + 1;
  const calls: RequestInit[] = [];
  globalThis.fetch = async (_url, init = {}) => {
    calls.push(init);
    return new Response(new ReadableStream({
      start(controller) {
        if (split) controller.enqueue(bytes.slice(0, split));
        controller.enqueue(bytes.slice(split));
        controller.close();
      },
    }));
  };
  return calls;
}

const run = (ctx: Partial<ChatRunContext> = {}, signal = new AbortController().signal) =>
  streamChatReply({ pagePath: '/react/test.md', ...ctx }, {
    signal,
    clientMessageId: 'u',
    assistantMessageId: 'a',
    question: '联网检索最新资料后，资料',
    history: () => [
      { id: 'summary', role: 'assistant', isSummary: true, content: '摘要' },
      { id: 'u', role: 'user', content: '资料' },
    ],
  });

test('filters unsafe, incomplete and duplicate URL sources', () => {
  expect(normalizeChatSources([...invalid, { ...source, snippet: 'omit' }, duplicate])).toEqual([source]);
  expect(normalizeChatSources(null)).toEqual([]);
});

test('v2 preserves split UTF-8, separates reasoning and replaces source snapshots', async () => {
  const persisted: string[] = [];
  const calls = mockStream([
    { type: 'sources', sources: [{ title: '旧', url: 'https://example.org/old' }] },
    { type: 'thinking', content: '推理' },
    { type: 'sources', sources: [...invalid, source, duplicate] },
    { type: 'delta', content: '<think>示例</think>答案' },
    { type: 'persisted', chatId: 'chat' },
    { type: 'done', status: 'complete' },
  ]);
  const result = await Array.fromAsync(run({
    ensureChat: async () => ({ chatId: 'chat', accessToken: 'test' }),
    onChatPersisted: (id) => persisted.push(id),
  }));
  expect(result.at(-1)).toEqual({ content: '<think>示例</think>答案', thinking: '推理', sources: [source] });
  expect(persisted).toEqual(['chat']);
  expect(calls).toHaveLength(1);
  expect(JSON.parse(String(calls[0].body))).toMatchObject({
    content: '资料', clientMessageId: 'u', assistantMessageId: 'a', enableWebSearch: true,
  });
});

test('short chat projects split think tags, excludes summary cards and retains sources', async () => {
  const calls = mockStream([
    { type: 'delta', content: '<thi' },
    { type: 'delta', content: 'nk>思考</think>正文' },
    { type: 'sources', sources: [source] },
    { type: 'done' },
  ]);
  const result = await Array.fromAsync(run());
  expect(result.at(-1)).toEqual({ content: '正文', thinking: '思考', sources: [source] });
  const body = JSON.parse(String(calls[0].body));
  expect(body.messages).toEqual([{ role: 'user', content: '资料' }]);
  expect(body.enableThinking).toBe(false);
});

test('fails closed on missing durable id, invalid completion, early EOF and cancellation', async () => {
  const calls = mockStream([{ type: 'delta', content: '正文' }]);
  await expect(Array.fromAsync(run({ ensureChat: async () => ' ' }))).rejects.toThrow('回答失败');
  expect(calls).toHaveLength(0);
  await expect(Array.fromAsync(run())).rejects.toThrow('回答失败');
  mockStream([{ type: 'delta', content: '正文' }, { type: 'done', status: 'failed' }]);
  await expect(Array.fromAsync(run({ chatId: 'chat' }))).rejects.toThrow('回答失败');
  const controller = new AbortController();
  const pending = run({}, controller.signal);
  await pending.next();
  controller.abort();
  await expect(pending.next()).rejects.toMatchObject({ name: 'AbortError' });
});

test('only restores the selected branch and its own source parts', () => {
  const base: ChatV2Message = {
    id: 'u', role: 'user', parts: [{ type: 'text', text: '问题' }], chatId: 'chat', userId: 'user',
    createdAt: '2026-12-26', metadata: {},
  };
  const old: ChatV2Message = {
    ...base, id: 'a1', parentMessageId: 'u', role: 'assistant', parts: [{ type: 'text', text: '旧答' }],
  };
  const next: ChatV2Message = {
    ...old, id: 'a2', parts: [
      { type: 'text', text: '新答' }, { type: 'source', source }, { type: 'source', source: duplicate },
    ],
  };
  expect(mapDurableBranchToUiMessages([base, old, next], 'a1').at(-1))
    .toEqual({ id: 'a1', role: 'assistant', content: '旧答' });
  expect(mapDurableBranchToUiMessages([base, old, next], 'a2').at(-1))
    .toEqual({ id: 'a2', role: 'assistant', content: '新答', sources: [source] });
  expect(buildChatV2PageUrl('/messages', { before: 'a/b', order: 'desc' }))
    .toBe('/messages?before=a%2Fb&order=desc');
});

test('uses selected knowledge scope unless the prompt explicitly changes it', async () => {
  const calls = mockStream([{ type: 'delta', content: '回答' }, { type: 'done', status: 'complete' }]);
  for (const [defaultScope, question, scope] of [
    ['module', '介绍', 'module'],
    ['module', '结合当前文章，介绍', 'article'],
    ['article', '结合本模块，介绍', 'module'],
  ] as const) {
    await Array.fromAsync(streamChatReply({ pagePath: '/design/README.md', defaultScope, chatId: 'c' }, {
      signal: new AbortController().signal,
      question,
      clientMessageId: 'm',
      history: () => [],
    }));
    expect(JSON.parse(String(calls.at(-1)?.body))).toMatchObject({ content: '介绍', context: { scope } });
  }
});

test('the first send uses the supplied identity and rejects stale or aborted creations', async () => {
  const signal = new AbortController().signal;
  let requests = 0;
  let identities = 0;
  const prepareAuth = async () => {
    identities++;
    return { userId: 'guest', accessToken: 'guest-token' };
  };
  globalThis.fetch = async (url, init) => {
    requests++;
    expect(url).toBe('/chat-proxy');
    expect(init?.credentials).toBe('include');
    expect(init?.method).toBe('POST');
    expect(init?.signal).toBe(signal);
    expect(new Headers(init?.headers).get('authorization')).toBe('Bearer guest-token');
    return Response.json({ id: 'chat', user_id: requests === 1 ? 'guest' : 'other' });
  };
  const options = { prepareAuth, signal, baseUrl: '/chat-proxy', unavailableMessage: 'identity' };
  await expect(startChat({}, options)).resolves.toMatchObject({ chat: { id: 'chat' }, accessToken: 'guest-token' });
  await expect(startChat({}, { ...options, userId: 'guest', accessToken: 'guest-token' }))
    .rejects.toThrow('identity');
  expect(identities).toBe(1);
  const pending = new AbortController();
  await expect(startChat({}, {
    ...options,
    signal: pending.signal,
    prepareAuth: () => {
      pending.abort();
      return prepareAuth();
    },
  })).rejects.toMatchObject({ name: 'AbortError' });
  expect(requests).toBe(2);
});

test('loads just one requested history page, guards cursor loops and preserves API failures', async () => {
  let requests = 0;
  globalThis.fetch = async (url) => {
    requests++;
    if (requests === 3) return Response.json({ code: 'FORBIDDEN', message: '拒绝' }, { status: 403 });
    const target = new URL(String(url), 'https://example.org');
    expect(target.pathname).toBe('/api/chats/a%2Fb/messages');
    expect(target.searchParams.get('before')).toBe('cur/1+');
    expect(target.searchParams.get('order')).toBe('desc');
    return Response.json({
      messages: [{ id: 'u', user_id: 'owner', chat_id: 'a/b', role: 'user', parts: [{ type: 'text', text: '前一页' }] }],
      prevCursor: requests === 1 ? 'cur/2' : 'cur/1+',
    });
  };
  const current = projectChatHistory([], 'cur/1+');
  const previous = await loadOlderChatPage('a/b', current, {});
  expect(requests).toBe(1);
  expect(previous.messages).toEqual([{ id: 'u', role: 'user', content: '前一页' }]);
  expect(previous.prevCursor).toBe('cur/2');
  await expect(loadOlderChatPage('a/b', current, {})).rejects.toThrow(/游标重复/);
  await expect(getChatV2('not-allowed')).rejects.toMatchObject({
    status: 403, code: 'FORBIDDEN', message: '拒绝',
  });
});

test('uses the actual service model for each stream and historical branch, never the current selector', async () => {
  const calls = mockStream([
    { type: 'meta', model: 'provider-model-version-a' },
    { type: 'thinking', content: '思考' },
    { type: 'delta', content: '回答' },
    { type: 'done', status: 'complete' },
  ]);
  const result = await Array.fromAsync(run({ chatId: 'chat' }));
  expect(result.map(({ model }) => model)).toEqual(['provider-model-version-a', 'provider-model-version-a']);
  const body = JSON.parse(String(calls[0].body));
  expect(body).not.toHaveProperty('model');
  expect(body).not.toHaveProperty('enableThinking');

  const reply: ChatV2Message = {
    id: 'reply', role: 'assistant', parts: [{ type: 'text', text: '回答' }],
    userId: 'owner', chatId: 'chat', createdAt: '2026-12-26', metadata: {},
  };
  const branch = [
    { ...reply, id: 'user', role: 'user' as const, metadata: { model: 'ignore' } },
    { ...reply, id: 'first', parentMessageId: 'user', metadata: { model: 'old-provider-model' } },
    { ...reply, id: 'second', parentMessageId: 'first' },
    { ...reply, id: 'third', parentMessageId: 'second', metadata: { model: '' } },
  ];
  expect(mapDurableBranchToUiMessages(branch).map(({ model }) => model))
    .toEqual([undefined, 'old-provider-model', undefined, undefined]);
});

test('rejects cross-account and cross-thread records before projecting any page', async () => {
  const options = { expectedUserId: 'owner' };
  const chat = { id: 'thread', user_id: 'owner' };
  const message = { id: 'reply', role: 'assistant', chat_id: 'thread', user_id: 'owner' };
  for (const record of [{ ...chat, id: 'other-thread' }, { ...chat, user_id: 'other' }]) {
    globalThis.fetch = async () => Response.json({ chat: record, messages: [] });
    await expect(getChatV2(chat.id, options)).rejects.toThrow('加载会话详情失败');
  }
  for (const record of [{ ...message, chat_id: 'other-thread' }, { ...message, user_id: 'other' }]) {
    globalThis.fetch = async () => Response.json({ chat, messages: [record] });
    await expect(getChatV2(chat.id, options)).rejects.toThrow('加载会话详情失败');
    await expect(loadOlderChatPage(chat.id, projectChatHistory([], 'before'), options))
      .rejects.toThrow('加载会话详情失败');
  }
});
