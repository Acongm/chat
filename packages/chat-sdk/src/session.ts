import type { CreateChatV2Request } from '@acongm-peng/kb-types';
import { createChatV2 } from './chats';
import type { ChatRunContext } from './chat-run';

export type ChatIdentity = { userId: string; accessToken: string };
export type PrepareChatIdentity = () => Promise<ChatIdentity | null>;
export type ChatBinding = Pick<ChatRunContext, 'chatId' | 'accessToken' | 'chatsBaseUrl' | 'onChatPersisted'> & {
  ensureChat: NonNullable<ChatRunContext['ensureChat']>;
};

/** 首次发送时才向调用方请求身份，后续请求始终使用本次创建会话的凭据。 */
export async function startChat(
  input: CreateChatV2Request,
  options: {
    userId?: string | null;
    accessToken?: string | null;
    prepareAuth?: PrepareChatIdentity;
    baseUrl?: string;
    signal?: AbortSignal;
    unavailableMessage: string;
  },
) {
  const { userId, accessToken, prepareAuth, baseUrl, signal } = options;
  signal?.throwIfAborted();
  const identity = userId && accessToken ? { userId, accessToken } : await prepareAuth?.();
  signal?.throwIfAborted();
  if (!identity?.userId || !identity.accessToken) throw new Error(options.unavailableMessage);
  const chat = await createChatV2(input, { baseUrl, signal, accessToken: identity.accessToken });
  signal?.throwIfAborted();
  if (!chat.id?.trim() || chat.userId !== identity.userId) throw new Error(options.unavailableMessage);
  return { chat, accessToken: identity.accessToken };
}
