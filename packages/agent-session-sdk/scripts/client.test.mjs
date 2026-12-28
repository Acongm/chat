import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createApiClient, ApiResponseError, apiOperations } from '../generated/client.ts';

test('all Nest operations dispatch the documented method, path and body format', async () => {
  const doc = JSON.parse(await readFile(new URL('../generated/openapi.json', import.meta.url)));
  const seen = new Set();
  const client = createApiClient({ fetch: async (url, { method, headers, body }) => {
    seen.add(method + ' ' + url);
    if (body instanceof FormData) assert(!headers.has('content-type'));
    else if (body !== undefined) assert.equal(headers.get('content-type'), 'application/json');
    return new Response(null);
  } });
  for (const [route, methods] of Object.entries(doc.paths)) {
    for (const [method, op] of Object.entries(methods)) {
      const path = Object.fromEntries(op.parameters.filter((p) => p.in === 'path').map((p) => [p.name, 'a/b']));
      const input = { path };
      if (op.requestBody) {
        input.body = op.requestBody.content['multipart/form-data'] ? new FormData() : {};
      }
      await client.request(op.operationId, input);
      assert(seen.has(method.toUpperCase() + ' ' + route.replace(/\{\w+\}/g, 'a%2Fb')));
      assert.equal(apiOperations[op.operationId].guard, op['x-guard']);
      assert.deepEqual(apiOperations[op.operationId].roles, op['x-roles']);
    }
  }
  assert.equal(seen.size, 120);
  assert.equal(apiOperations.FamilyController_homeworkHistory.guard, 'SupabaseAuthGuard');
  assert.equal(apiOperations.HomeworkMacController_validate.guard, 'HomeworkDeviceGuard');
  assert.equal(apiOperations.FamilyController_homework.guard, 'SupabaseAuthGuard');
  assert.equal(apiOperations.LifeController_report.guard, 'HomeworkDeviceGuard');
  assert.equal(apiOperations.HomeworkMacController_claim.guard, 'HomeworkDeviceGuard');
  assert.equal(Object.keys(apiOperations).length, seen.size);
});

test('Chat v2 supports custom BFF, cursor encoding, cancellation and unconsumed SSE', async () => {
  const signal = new AbortController().signal;
  const stream = 'event: done\ndata: {"type":"done"}\n\n';
  const calls = [];
  const client = createApiClient({
    baseUrl: '/mock/', pathPrefix: '/api/chats', credentials: 'include',
    headers: { 'x-request-id': 'session' },
    fetch: async (url, init) => {
      calls.push({ url, ...init });
      if (url.endsWith('/stream')) return new Response(stream, { status: 201 });
      return Response.json({ messages: [], nextCursor: null });
    },
  });
  const path = { id: 'one' };
  const page = await client.json('ChatController_messages', {
    path, query: { before: 'a+b=', limit: 1, after: undefined, order: 'desc' },
  });
  assert.deepEqual(page.messages, []);
  assert.equal(calls[0].url, '/mock/one/messages?before=a%2Bb%3D&limit=1&order=desc');
  const body = { content: '测试', enableThinking: false, maxTokens: 10 };
  const response = await client.request('ChatController_streamMessage', {
    path, body, signal, headers: { accept: 'text/event-stream', 'x-request-id': 'turn' },
  });
  assert.equal(response.bodyUsed, false);
  assert.equal(await response.text(), stream);
  assert.equal(calls[1].url, '/mock/one/messages/stream');
  assert.equal(calls[1].credentials, 'include');
  assert.equal(calls[1].headers.get('x-request-id'), 'turn');
  assert.equal(calls[1].headers.get('accept'), 'text/event-stream');
  assert.deepEqual(JSON.parse(calls[1].body), body);
  assert.equal(calls[1].signal, signal);
  await assert.rejects(client.request('ChatController_get', { path: { id: '..' } }), TypeError);
  await assert.rejects(client.request('RoutesController_listRoutes'), TypeError);
  assert.equal(calls.length, 2);
});

test('json reports errors and preserves the original response for domain handlers', async () => {
  const response = Response.json({ code: 'ROLE_FORBIDDEN' }, { status: 403 });
  const client = createApiClient({ fetch: async () => response });
  await assert.rejects(client.json('RoutesController_listRoutes'), (error) =>
    error instanceof ApiResponseError && error.response === response);
  assert.equal((await response.json()).code, 'ROLE_FORBIDDEN');
});

test('typed operations preserve required path, request and response types', async () => {
  const { default: ts } = await import('typescript');
  const { fileURLToPath } = await import('node:url');
  const program = ts.createProgram([fileURLToPath(new URL('client.types.ts', import.meta.url))], {
    strict: true, skipLibCheck: true, noEmit: true, types: [],
    target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  });
  const errors = ts.getPreEmitDiagnostics(program);
  assert.equal(errors.length, 0, ts.formatDiagnostics(errors, {
    getCanonicalFileName: (name) => name, getCurrentDirectory: process.cwd, getNewLine: () => '\n',
  }));
});
