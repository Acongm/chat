import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react';
import {
  createThinkSplitState,
  deriveTagOptions,
  flushThinkSplit,
  modelHistory,
  normalizeComposerText,
  resolveCallSource,
  splitThinkDelta,
  streamChatMessageV2,
  streamChatV1,
} from '@acongm-peng/agent-session-sdk';
import type { ChatModelId, ChatUiMessage, ChatV1Context } from '@acongm-peng/kb-types';
import type { DocChatContext } from '../types';

function textFromMessage(message: ThreadMessage | undefined): string {
  if (!message) return '';
  return message.content
    .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
    .map((part) => part.text)
    .join('');
}

function toUiMessages(messages: readonly ThreadMessage[]): ChatUiMessage[] {
  return messages
    .filter((message) => message.role === 'user' || message.role === 'assistant')
    .map((message) => ({
      id: message.id,
      role: message.role as 'user' | 'assistant',
      content: textFromMessage(message),
      isSummary: Boolean(message.metadata?.custom?.isSummary),
      isError: message.status?.type === 'incomplete',
    }));
}

function yieldParts(thinking: string, text: string) {
  const content: Array<{ type: 'reasoning'; text: string } | { type: 'text'; text: string }> =
    [];

  if (thinking) {
    content.push({ type: 'reasoning', text: thinking });
  }
  if (text) {
    content.push({ type: 'text', text });
  }

  return { content };
}

/** Omit empty optional strings — Nest `@IsOptional` + `@Length` rejects `""`. */
function buildRequestContext(
  scope: ChatV1Context['scope'],
  pagePath: string,
  moduleKey: string | undefined,
  title: string | undefined,
  tags: string[] | undefined,
  content: string | undefined,
): ChatV1Context {
  const context: ChatV1Context = {
    scope,
    pagePath: pagePath || '/',
    moduleKey: moduleKey?.trim() || '_general',
    title: title?.trim() || '通用对话',
    tags: tags ?? [],
  };
  const trimmed = content?.trim();
  if (trimmed) context.content = trimmed;
  return context;
}

function findLastUser(messages: readonly ThreadMessage[]) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index]?.role === 'user') {
      return { index, message: messages[index]! };
    }
  }
  return null;
}

/**
 * assistant-ui LocalRuntime 的 `unstable_parentId` 指向“本次 assistant 的 parent”
 * （通常就是当前 user），而 Chat v2 `parentMessageId` 表示“当前 user 的 parent”。
 * 因此从 active message branch 中取当前 user 前一条消息，而不能直接透传
 * `unstable_parentId`。
 */
function parentOfCurrentUser(
  messages: readonly ThreadMessage[],
  userIndex: number,
): string | undefined {
  // Local cards and interrupted answers have no durable message reference.
  for (let i = userIndex - 1; i >= 0; i--) {
    const previous = messages[i];
    if (previous.metadata?.custom?.isSummary || previous.status?.type === 'incomplete')
      continue;
    return previous.id;
  }
  return undefined;
}

function createRunId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  throw new Error('Chat v2 requires crypto.randomUUID() for durable run ids.');
}

/**
 * ChatModelAdapter：
 * - chatId 存在时走 Chat v2 durable API；
 * - portal 等无 durable chat 场景继续走 ChatV1 short stream；
 * - 不从 Chat v2 静默回退到 legacy `/api/chat/threads`。
 */
export function createDocChatModelAdapter(
  getContext: () => DocChatContext & { model?: ChatModelId },
): ChatModelAdapter {
  return {
    async *run({ messages, abortSignal, unstable_assistantMessageId }) {
      const ctx = getContext();
      const {
        pagePath,
        moduleKey,
        title,
        tags = [],
        content,
        streamUrl,
        model,
        enableThinking = false,
        maxTokens,
        historyMode = 'short',
        chatsBaseUrl,
        accessToken,
        callSourcePrefix = 'portal',
        ensureChat,
        onChatPersisted,
      } = ctx;

      const currentUser = findLastUser(messages);
      const question = normalizeComposerText(textFromMessage(currentUser?.message));
      if (!currentUser || !question) {
        yield { content: [{ type: 'text', text: '' }] };
        return;
      }

      const tagOptions = deriveTagOptions(question);
      const apiQuestion = tagOptions.promptForApi || question;
      const enableWebSearch = tagOptions.enableWebSearch;
      const callSource = resolveCallSource(tagOptions.scope, enableWebSearch, callSourcePrefix);

      const requestContext = buildRequestContext(
        tagOptions.scope,
        pagePath,
        moduleKey,
        title,
        tags,
        content,
      );

      let chatId = ctx.chatId?.trim() || '';
      let token = accessToken;
      if (!chatId && ensureChat) {
        const session = await ensureChat({
          title: apiQuestion.replace(/\s+/g, ' ').trim().slice(0, 80),
        });
        chatId = typeof session === 'string' ? session : session.chatId;
        if (typeof session !== 'string') token = session.accessToken;
        abortSignal.throwIfAborted();
      }

      const requestOptions = {
        context: requestContext,
        enableWebSearch,
        maxTokens,
        ...(model ? { model } : { enableThinking }),
      };
      const events = chatId
        ? await streamChatMessageV2(
            chatId,
            {
              content: apiQuestion,
              clientMessageId: currentUser.message.id,
              parentMessageId: parentOfCurrentUser(messages, currentUser.index),
              assistantMessageId: unstable_assistantMessageId,
              runId: createRunId(),
              ...requestOptions,
            },
            {
              signal: abortSignal,
              accessToken: token ?? undefined,
              baseUrl: chatsBaseUrl,
            },
          )
        : await streamChatV1(
            {
              messages: modelHistory(toUiMessages(messages)),
              ...requestOptions,
              historyMode,
            },
            { signal: abortSignal, callSource, url: streamUrl },
          );

      let thinking = '';
      let text = '';
      const thinkState = createThinkSplitState();

      let complete = false;
      for await (const event of events) {
        if (event.type === 'done') {
          if ('status' in event && event.status !== undefined && event.status !== 'complete') {
            throw new Error('回答失败');
          }
          complete = true;
          break;
        }
        if (event.type === 'thinking') {
          thinking += event.content || '';
          yield yieldParts(thinking, text);
        }
        if (event.type === 'delta' && event.content) {
          if (chatId) {
            // v2 already separates reasoning from the answer on the server.
            text += event.content;
          } else {
            const split = splitThinkDelta(event.content, thinkState);
            thinking += split.thinking;
            text += split.text;
          }
          yield yieldParts(thinking, text);
        }
        if (event.type === 'persisted' && 'chatId' in event && event.chatId) {
          onChatPersisted?.(event.chatId);
        }
        if (event.type === 'error') {
          const error = new Error(event.message || '回答失败');
          if ('code' in event && event.code) error.name = event.code;
          throw error;
        }
      }

      abortSignal.throwIfAborted();
      if (!complete) throw new Error('回答失败');
      const leftover = flushThinkSplit(thinkState);
      thinking += leftover.thinking;
      text += leftover.text;
      if (leftover.thinking || leftover.text) {
        yield yieldParts(thinking, text);
      }

      if (!text) {
        throw new Error('模型没有返回内容，请重试。');
      }
    },
  };
}
