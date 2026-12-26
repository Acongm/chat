import type { components } from '@acongm-peng/agent-session-sdk/generated/types';

export type ChatV2Part = components['schemas']['ChatMessageRecord']['parts'][number];

export type ChatV2Record = {
  id: string;
  userId: string;
  title?: string;
  pagePath?: string;
  moduleKey?: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type ChatV2Message = {
  id: string;
  chatId: string;
  userId: string;
  clientMessageId?: string;
  parentMessageId?: string;
  role: 'user' | 'assistant' | 'system' | 'tool';
  parts: ChatV2Part[];
  metadata: Record<string, unknown>;
  createdAt: string;
};

export type ChatV2Page<T> = {
  items: T[];
  nextCursor?: string;
  /** Tail-first pagination: cursor for older messages. */
  prevCursor?: string;
};

export type ChatV2Detail = {
  chat: ChatV2Record;
  messages: ChatV2Message[];
  nextCursor?: string;
  prevCursor?: string;
};

export type CreateChatV2Request = components['schemas']['CreateChatDto'];
export type UpdateChatV2Request = components['schemas']['UpdateChatDto'];
export type CreateChatV2MessageRequest = components['schemas']['CreateChatMessageDto'];

export type ChatV2StreamEvent = components['schemas']['ChatStreamEvent'];
export type ChatV2UserPersistedEvent = Extract<ChatV2StreamEvent, { type: 'user-persisted' }>;
export type ChatV2PersistedEvent = Extract<ChatV2StreamEvent, { type: 'persisted' }>;
export type ChatV2DoneEvent = Extract<ChatV2StreamEvent, { type: 'done' }>;
export type ChatV2ErrorEvent = Extract<ChatV2StreamEvent, { type: 'error' }>;

export type ChatV2Capabilities = {
  durableSend: true;
  durableRetry: true;
  durableReload: true;
  durableEditBranch: true;
  durableCancel: true;
  cursorPagination: true;
  historyUpdate: false;
  historyDelete: false;
  resume: false;
};

export const CHAT_V2_CAPABILITIES: ChatV2Capabilities = {
  durableSend: true,
  durableRetry: true,
  durableReload: true,
  durableEditBranch: true,
  durableCancel: true,
  cursorPagination: true,
  historyUpdate: false,
  historyDelete: false,
  resume: false,
};
