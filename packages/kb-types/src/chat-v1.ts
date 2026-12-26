import type { components } from '@acongm-peng/agent-session-sdk/generated/types';

export type ChatV1Message = components['schemas']['ChatV1MessageDto'];
export type ChatRole = ChatV1Message['role'];
export type ChatHistoryMode = NonNullable<ChatV1Request['historyMode']>;
export type ChatScope = NonNullable<components['schemas']['ChatV1ContextDto']['scope']>;
export type ChatModelId = NonNullable<ChatV1Request['model']>;

/** 业务模块接入时须明确知识定位，正文与哈希可按需附加。 */
type ContextDto = components['schemas']['ChatV1ContextDto'];
export type ChatV1Context = ContextDto & Required<
  Pick<ContextDto, 'scope' | 'pagePath' | 'moduleKey' | 'title' | 'tags'>
>;
export type ChatV1Request = components['schemas']['ChatV1Dto'] & { context: ChatV1Context };

export type ChatV1Source = {
  title?: string;
  url?: string;
};

/** 已验证、可用于答复展示的检索来源。 */
export type ChatSource = Required<ChatV1Source>;

export type ChatV1JsonResponse = {
  provider: string;
  model: string;
  message: string;
  thinking?: string;
  sources?: ChatV1Source[];
  conversationId?: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
};

export type ChatV1StreamMetaEvent = {
  type: 'meta';
  provider?: string;
  model?: string;
  conversationId?: string;
  enableThinking?: boolean;
};

export type ChatV1StreamSourcesEvent = {
  type: 'sources';
  sources: ChatV1Source[];
};

export type ChatV1StreamThinkingEvent = {
  type: 'thinking';
  content?: string;
};

export type ChatV1StreamDeltaEvent = {
  type: 'delta';
  content?: string;
};

export type ChatV1StreamUsageEvent = {
  type: 'usage';
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
};

export type ChatV1StreamDoneEvent = {
  type: 'done';
};

export type ChatV1StreamErrorEvent = {
  type: 'error';
  message?: string;
};

/** 长对话 thread stream 落库确认（starter PR #22） */
export type ChatV1StreamPersistedEvent = {
  type: 'persisted';
  messageId?: string;
  threadId?: string;
};

export type ChatV1StreamEvent =
  | ChatV1StreamMetaEvent
  | ChatV1StreamSourcesEvent
  | ChatV1StreamThinkingEvent
  | ChatV1StreamDeltaEvent
  | ChatV1StreamUsageEvent
  | ChatV1StreamDoneEvent
  | ChatV1StreamErrorEvent
  | ChatV1StreamPersistedEvent;

/** 日限额 429 响应体（code: CHAT_RATE_LIMIT） */
export type ChatRateLimitErrorBody = {
  ok?: false;
  statusCode?: 429;
  code: 'CHAT_RATE_LIMIT';
  message: string | string[];
  limit?: number;
  remaining?: number;
  resetAt?: string;
  tier?: 'anon' | 'user';
  path?: string;
  requestId?: string;
};

/** UI 会话消息（含摘要卡 / 流式 / 错误态） */
export type ChatUiMessage = {
  id: string;
  role: ChatRole;
  content: string;
  /** 本条回复的实际服务模型原值，历史记录可能缺失。 */
  model?: string;
  thinking?: string;
  sources?: ChatSource[];
  isSummary?: boolean;
  isError?: boolean;
  streaming?: boolean;
};
