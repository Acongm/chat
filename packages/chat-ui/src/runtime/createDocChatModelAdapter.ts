import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react';
import { normalizeComposerText, streamChatReply } from '@acongm-peng/chat-sdk';
import type { ChatModelId } from '@acongm-peng/chat-sdk';
import type { DocChatContext } from '../types';
import { replyParts, textFromMessage, toUiMessages } from './chat-message-parts';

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
      const currentUser = findLastUser(messages);
      const question = currentUser && normalizeComposerText(textFromMessage(currentUser.message));
      if (!currentUser || !question) {
        yield { content: [{ type: 'text', text: '' }] };
        return;
      }

      const replies = streamChatReply(ctx, {
        signal: abortSignal,
        question,
        model: ctx.model,
        clientMessageId: currentUser.message.id,
        assistantMessageId: unstable_assistantMessageId,
        parentMessageId: parentOfCurrentUser(messages, currentUser.index),
        history: () => toUiMessages(messages),
      });
      for await (const reply of replies) {
        yield {
          content: replyParts(reply),
          ...(reply.model ? { metadata: { custom: { model: reply.model } } } : {}),
        };
      }
    },
  };
}
