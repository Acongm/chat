import { createApiClient, type ApiResponse } from '@acongm-peng/agent-session-sdk';
import type {
  ChatV2Detail,
  ChatV2Message,
  ChatV2Page,
  ChatV2Record,
  ChatV2StreamEvent,
  CreateChatV2MessageRequest,
  CreateChatV2Request,
  UpdateChatV2Request,
} from '@acongm-peng/kb-types';
import {
  normalizeChatV2Message,
  normalizeChatV2Record,
  type RawChatV2Record,
} from './chat-v2-normalize';
import { ChatStreamError, parseSseStream } from './chat-stream';

export const DEFAULT_CHATS_PROXY = '/api/chats';
export const DEFAULT_CHATS_UPSTREAM = 'https://api.acongm.com/api/chats';

export type ChatV2RequestOptions = {
  baseUrl?: string;
  accessToken?: string;
  signal?: AbortSignal;
};

export function resolveChatsBaseUrl(configured?: string): string {
  const value = (configured ?? '').trim();
  return value || DEFAULT_CHATS_PROXY;
}

function chatClient({ accessToken, baseUrl }: ChatV2RequestOptions) {
  return createApiClient({
    baseUrl: resolveChatsBaseUrl(baseUrl),
    pathPrefix: DEFAULT_CHATS_PROXY,
    credentials: 'include',
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
    fetch: chatFetch,
  });
}

function isNetworkFetchError(error: unknown): boolean {
  if (!(error instanceof TypeError)) return false;
  return /failed to fetch|networkerror|load failed/i.test(error.message);
}

async function chatFetch(url: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch (error) {
    if (isNetworkFetchError(error)) {
      throw new ChatStreamError('无法连接会话服务，请重试', {
        status: 0,
        code: 'CHAT_NETWORK',
      });
    }
    throw error;
  }
}

async function readBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') || '';
  try {
    if (contentType.includes('application/json')) return await response.json();
    const text = await response.text();
    return text ? { message: text } : undefined;
  } catch {
    return undefined;
  }
}

function apiError(response: Response, body: unknown): ChatStreamError {
  const record =
    body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const message =
    typeof record.message === 'string'
      ? record.message
      : `Chat 请求失败 (${response.status})`;
  return new ChatStreamError(message, {
    status: response.status,
    code: typeof record.code === 'string' ? record.code : undefined,
    body,
  });
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await readBody(response);
    throw apiError(response, body);
  }
  return (await response.json()) as T;
}

export async function listChatsV2(
  page: { limit?: number; after?: string } = {},
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Page<ChatV2Record>> {
  const response = await chatClient(options).request('ChatController_list', {
    query: page, signal: options.signal,
  });
  const raw = await readJson<ApiResponse<'ChatController_list'>>(response);
  return {
    items: (raw.chats ?? []).map(normalizeChatV2Record),
    nextCursor: raw.nextCursor ?? undefined,
  };
}

export async function createChatV2(
  input: CreateChatV2Request = {},
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Record> {
  const response = await chatClient(options).request('ChatController_create', {
    body: input, signal: options.signal,
  });
  return normalizeChatV2Record(await readJson<RawChatV2Record>(response));
}

type RawMessagePage = ApiResponse<'ChatController_messages'>;

function messagePage(raw: RawMessagePage): ChatV2Page<ChatV2Message> {
  return {
    items: (raw.messages ?? []).map(normalizeChatV2Message),
    nextCursor: raw.nextCursor ?? undefined,
    prevCursor: raw.prevCursor ?? undefined,
  };
}

export async function getChatV2(
  id: string,
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Detail> {
  const response = await chatClient(options).request('ChatController_get', {
    path: { id }, query: { order: 'desc' }, signal: options.signal,
  });
  const raw = await readJson<ApiResponse<'ChatController_get'>>(response);
  const { items, ...cursors } = messagePage(raw);
  return { chat: normalizeChatV2Record(raw.chat), messages: items, ...cursors };
}

export async function listChatMessagesV2(
  id: string,
  page: { limit?: number; after?: string; before?: string; order?: 'asc' | 'desc' } = {},
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Page<ChatV2Message>> {
  const response = await chatClient(options).request('ChatController_messages', {
    path: { id }, query: page, signal: options.signal,
  });
  return messagePage(await readJson<RawMessagePage>(response));
}

export async function updateChatV2(
  id: string,
  patch: UpdateChatV2Request,
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Record> {
  const response = await chatClient(options).request('ChatController_update', {
    path: { id }, body: patch, signal: options.signal,
  });
  return normalizeChatV2Record(await readJson<RawChatV2Record>(response));
}

export async function deleteChatV2(
  id: string,
  options: ChatV2RequestOptions = {},
): Promise<void> {
  const response = await chatClient(options).request('ChatController_remove', {
    path: { id }, signal: options.signal,
  });
  if (!response.ok) throw apiError(response, await readBody(response));
}

export async function streamChatMessageV2(
  id: string,
  input: CreateChatV2MessageRequest,
  options: ChatV2RequestOptions = {},
): Promise<AsyncGenerator<ChatV2StreamEvent>> {
  const response = await chatClient(options).request('ChatController_streamMessage', {
    path: { id },
    headers: { Accept: 'text/event-stream' },
    body: input,
    signal: options.signal,
  });
  if (!response.ok || !response.body) throw apiError(response, await readBody(response));
  return parseSseStream<ChatV2StreamEvent>(response.body);
}
