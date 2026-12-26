import type { SourceMessagePart, ThreadMessage } from '@assistant-ui/react';
import type { ChatUiMessage } from '@acongm-peng/chat-sdk';
import { normalizeChatSources } from '@acongm-peng/chat-sdk';

export function replyParts(reply: Pick<ChatUiMessage, 'content' | 'thinking' | 'sources'>) {
  const parts: Array<
    { type: 'reasoning'; text: string } | { type: 'text'; text: string } | SourceMessagePart
  > = [];
  if (reply.thinking) parts.push({ type: 'reasoning', text: reply.thinking });
  if (reply.content) parts.push({ type: 'text', text: reply.content });
  for (const { title, url } of reply.sources ?? []) {
    parts.push({ type: 'source', sourceType: 'url', id: url, url, title });
  }
  return parts;
}

export function textFromMessage(message: ThreadMessage): string {
  return message.content
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('');
}

export function toUiMessages(messages: readonly ThreadMessage[]): ChatUiMessage[] {
  const result: ChatUiMessage[] = [];
  for (const message of messages) {
    const { role, id } = message;
    if (role !== 'user' && role !== 'assistant') continue;
    const thinking = message.content
      .filter((part) => part.type === 'reasoning')
      .map((part) => part.text)
      .join('')
      .trim();
    const sources = normalizeChatSources(message.content.filter((part) => part.type === 'source'));
    const model = message.metadata?.custom?.model;
    result.push({
      ...(role === 'assistant' && typeof model === 'string' && model.trim() ? { model } : {}),
      id,
      role,
      content: textFromMessage(message),
      ...(thinking ? { thinking } : {}),
      ...(sources.length ? { sources } : {}),
      isSummary: Boolean(message.metadata?.custom?.isSummary),
      isError: message.status?.type === 'incomplete',
    });
  }
  return result;
}
