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
  /** 本地校验返回数据归属，不会作为认证或查询参数发送。 */
  expectedUserId?: string;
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
  const items = (raw.chats ?? []).map(normalizeChatV2Record);
  if (options.expectedUserId && items.some((chat) => chat.userId !== options.expectedUserId)) {
    throw new Error('加载会话失败');
  }
  return {
    items,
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

/**
 * __CUSTOM__TAG__
 * @purpose 同时检查会话详情和历史分页的归属，拒绝跨账号、跨会话的消息。
 * @reason 对话缓存与分支投影都在 SDK 返回后建立，不能混入另一身份的记录。
 */
function messagePage(raw: RawMessagePage, chatId: string, owner?: string): ChatV2Page<ChatV2Message> {
  const items = (raw.messages ?? []).map(normalizeChatV2Message);
  if (items.some((message) => message.chatId !== chatId || (owner && message.userId !== owner))) {
    throw new Error('加载会话详情失败');
  }
  return {
    items,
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
  const chat = normalizeChatV2Record(raw.chat);
  if (chat.id !== id || (options.expectedUserId && chat.userId !== options.expectedUserId)) {
    throw new Error('加载会话详情失败');
  }
  const { items, ...cursors } = messagePage(raw, id, chat.userId);
  return { chat, messages: items, ...cursors };
}

export async function listChatMessagesV2(
  id: string,
  page: { limit?: number; after?: string; before?: string; order?: 'asc' | 'desc' } = {},
  options: ChatV2RequestOptions = {},
): Promise<ChatV2Page<ChatV2Message>> {
  const response = await chatClient(options).request('ChatController_messages', {
    path: { id }, query: page, signal: options.signal,
  });
  return messagePage(await readJson<RawMessagePage>(response), id, options.expectedUserId);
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
