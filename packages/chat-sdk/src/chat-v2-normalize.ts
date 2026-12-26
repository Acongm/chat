import type {
  ChatV2Message,
  ChatV2Record,
} from '@acongm-peng/kb-types';

import type { components } from '@acongm-peng/agent-session-sdk';

export type RawChatV2Record = components['schemas']['ChatRecord'];
export type RawChatV2Message = components['schemas']['ChatMessageRecord'];

export function normalizeChatV2Record(raw: RawChatV2Record): ChatV2Record {
  return {
    id: raw.id,
    userId: raw.user_id,
    title: raw.title || undefined,
    pagePath: raw.page_path || undefined,
    moduleKey: raw.module_key || undefined,
    metadata: raw.metadata || {},
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  };
}

export function normalizeChatV2Message(raw: RawChatV2Message): ChatV2Message {
  return {
    id: raw.id,
    chatId: raw.chat_id,
    userId: raw.user_id,
    clientMessageId: raw.client_message_id || undefined,
    parentMessageId: raw.parent_message_id || undefined,
    role: raw.role,
    parts: Array.isArray(raw.parts)
      ? raw.parts.filter((part) => part && typeof part.type === 'string')
      : [],
    metadata: raw.metadata || {},
    createdAt: raw.created_at,
  };
}

export function buildChatV2PageUrl(
  baseUrl: string,
  options: { limit?: number; after?: string; before?: string; order?: 'asc' | 'desc' },
): string {
  const params = new URLSearchParams();
  if (options.limit !== undefined) params.set('limit', String(options.limit));
  if (options.after) params.set('after', options.after);
  if (options.before) params.set('before', options.before);
  if (options.order) params.set('order', options.order);
  const query = params.toString();
  return query ? `${baseUrl}?${query}` : baseUrl;
}
