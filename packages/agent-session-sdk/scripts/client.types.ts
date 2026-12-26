import { createApiClient, type ApiInput, type ApiResponse } from '../generated/client';
import type { components } from '../generated/types';

type Expect<T extends true> = T;
type Schemas = components['schemas'];
type StreamInput = ApiInput<'ChatController_streamMessage'>;
export type ContractChecks = [
  Expect<ApiResponse<'ChatController_list'>['chats'] extends Schemas['ChatRecord'][] ? true : false>,
  Expect<{} extends StreamInput ? false : true>,
  Expect<{} extends StreamInput['body'] ? false : true>,
  Expect<{} extends StreamInput['path'] ? false : true>,
  Expect<{ path: string } extends ApiInput<'AiController_createSummary'>['body'] ? false : true>,
  Expect<ApiInput<'UploadController_upload'>['body'] extends FormData ? true : false>,
];

// Compile-only calls also exercise generic inference at the public client boundary.
export async function checkChatTypes(id: string, signal: AbortSignal) {
  const client = createApiClient();
  const record: Schemas['ChatRecord'] = await client.json('ChatController_create', { body: {} });
  const page = await client.json('ChatController_messages', {
    path: { id }, query: { before: 'cursor', limit: 20, order: 'desc' }, signal,
  });
  const history: Schemas['ChatMessageRecord'][] = page.messages;
  const response: Response = await client.request('ChatController_streamMessage', {
    path: { id: record.id }, body: { content: '测试', model: 'deepseek-flash' }, signal,
  });
  return { history, response };
}
