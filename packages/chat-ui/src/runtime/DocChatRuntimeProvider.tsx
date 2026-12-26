'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AssistantRuntimeProvider,
  ExportedMessageRepository,
  useLocalRuntime,
  type ThreadMessageLike,
} from '@assistant-ui/react';
import type { ChatModelId, ChatUiMessage } from '@acongm-peng/chat-sdk';
import {
  buildSummaryCardContent,
  clearChatHistory,
  loadChatHistory,
  loadSummaryV1,
  normalizeChatSources,
  saveChatHistory,
} from '@acongm-peng/chat-sdk';
import type { DocChatContext } from '../types';
import { useChatSurface } from '../ChatUiProvider';
import { DocChatConfigProvider } from './DocChatConfigContext';
import { replyParts, toUiMessages } from './chat-message-parts';
import { createDocChatModelAdapter } from './createDocChatModelAdapter';

function toThreadMessage(message: ChatUiMessage): ThreadMessageLike {
  // assistant-ui：status 仅允许出现在 assistant 消息上
  const content = message.role === 'assistant'
    ? replyParts({ ...message, sources: normalizeChatSources(message.sources) })
    : [{ type: 'text' as const, text: message.content }];

  const base: ThreadMessageLike = {
    id: message.id,
    role: message.role,
    content: content.length ? content : [{ type: 'text', text: '' }],
    metadata: {
      custom: {
        ...(message.model ? { model: message.model } : {}),
        isSummary: Boolean(message.isSummary),
        isError: Boolean(message.isError),
      },
    },
  };

  if (message.role !== 'assistant') return base;

  return {
    ...base,
    status: message.isError
      ? { type: 'incomplete', reason: 'error', error: message.content }
      : { type: 'complete', reason: 'stop' },
  };
}

function historyKey(context: DocChatContext): string {
  if (context.runtimeKey?.trim()) return context.runtimeKey.trim();
  return context.threadId ? `thread:${context.threadId}` : context.pagePath;
}

async function bootstrapMessages(
  storageKey: string,
  pagePath: string,
  summariesUrl: string | undefined,
  skipSummary: boolean,
  durable: boolean,
): Promise<ChatUiMessage[]> {
  const history = durable ? [] : loadChatHistory(sessionStorage, storageKey);
  if (skipSummary || history.some((message) => message.isSummary)) return history;
  const result = await loadSummaryV1(pagePath, { url: summariesUrl }).catch(() => null);
  return [
    {
      id: 'summary-' + pagePath,
      role: 'assistant',
      content: buildSummaryCardContent(result, { snapshotMissing: result === null }),
      isSummary: true,
    },
    ...history,
  ];
}

export type DocChatRuntimeProviderProps = {
  context: DocChatContext;
  active?: boolean;
  /** 覆盖 bootstrap（如从 Threads API 恢复消息） */
  seedMessages?: ChatUiMessage[] | null;
  children: ReactNode;
};

type RuntimeInnerProps = {
  context: DocChatContext;
  initialMessages: readonly ThreadMessageLike[];
  children: ReactNode;
};

/**
 * LocalRuntime 内核：assistant-ui 管消息 / 停止 / 重试；
 * 仅注入薄 ChatModelAdapter + 初始摘要/历史。
 */
function DocChatRuntimeInner({ context, initialMessages, children }: RuntimeInnerProps) {
  const [selection, setModel] = useState<ChatModelId>();
  const displayedModel = selection ?? context.defaultModel;
  const durable = Boolean(context.ensureChat || context.chatId);
  const model = durable && context.useServerModel ? selection : displayedModel;
  const contextRef = useRef({ ...context, model });
  contextRef.current = { ...context, model };

  const adapter = useMemo(() => createDocChatModelAdapter(() => contextRef.current), []);

  const runtime = useLocalRuntime(adapter, { initialMessages });

  useEffect(() => () => runtime.thread.cancelRun(), [runtime]);

  // A history page describes the branch at restore time. Only prepend its missing
  // ancestors, keeping the live repository (including retries) and selected head.
  useEffect(() => {
    const thread = runtime.thread;
    const prependHistory = () => {
      const { messages } = thread.getState();
      // The page summary can render before the persisted thread has loaded.
      // It carries no live conversation and may be replaced on first restore.
      if (messages.every((message) => message.metadata.custom?.isSummary)) {
        if (initialMessages.length && initialMessages[0].id !== messages[0]?.id) {
          thread.reset(initialMessages);
        }
        return;
      }
      const start = initialMessages.findIndex((message) => message.id === messages[0].id);
      if (start <= 0) return;

      const older = ExportedMessageRepository.fromArray(initialMessages.slice(0, start));
      const parentId = older.messages[start - 1].message.id;
      const live = thread.export();
      thread.import({
        headId: live.headId,
        messages: [
          ...older.messages,
          ...live.messages.map((item) =>
            item.message.id === messages[0].id ? { ...item, parentId } : item,
          ),
        ],
      });
    };

    if (!thread.getState().isRunning) return prependHistory();
    const unsubscribe = thread.subscribe(() => {
      if (thread.getState().isRunning) return;
      unsubscribe();
      prependHistory();
    });
    return unsubscribe;
  }, [initialMessages, runtime]);

  const persist = useCallback(() => {
    if (typeof sessionStorage === 'undefined') return;
    const messages = runtime.thread.getState().messages;
    saveChatHistory(sessionStorage, historyKey(context), toUiMessages(messages));
  }, [context, runtime]);

  useEffect(() => {
    if (durable) return;
    return runtime.thread.subscribe(() => {
      const { isRunning } = runtime.thread.getState();
      if (!isRunning) persist();
    });
  }, [durable, runtime, persist]);

  const { portalContainer, active: enabled = true } = useChatSurface();
  useEffect(() => {
    if (!enabled) return;
    const events = portalContainer ?? window;
    const onClear = () => {
      runtime.thread.cancelRun();
      const cards = initialMessages.filter((m) => m.metadata?.custom?.isSummary);
      if (!durable) clearChatHistory(sessionStorage, historyKey(context));
      runtime.thread.reset([...cards]);
    };
    events.addEventListener('acongm-chat-clear', onClear);
    return () => events.removeEventListener('acongm-chat-clear', onClear);
  }, [context, durable, enabled, initialMessages, portalContainer, runtime]);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <DocChatConfigProvider value={displayedModel ? { model: displayedModel, onModelChange: setModel } : null}>
        {children}
      </DocChatConfigProvider>
    </AssistantRuntimeProvider>
  );
}

export function DocChatRuntimeProvider(props: DocChatRuntimeProviderProps) {
  if (props.active === false) return null;
  return <SessionThread key={historyKey(props.context)} {...props} />;
}

function SessionThread({ context, seedMessages, children }: DocChatRuntimeProviderProps) {
  const [bootstrap, setBootstrap] = useState<ChatUiMessage[] | null>(null);
  const { pagePath, moduleKey, summariesUrl } = context;
  const storageKey = historyKey(context);
  const needsBootstrap = seedMessages == null;
  const durable = Boolean(context.ensureChat || context.chatId);
  const skipSummary = Boolean(context.threadId) || pagePath === '/' || moduleKey === '_general';

  useEffect(() => {
    if (!needsBootstrap) return;
    let cancelled = false;
    void bootstrapMessages(storageKey, pagePath, summariesUrl, skipSummary, durable).then(
      (messages) => {
        if (!cancelled) setBootstrap(messages);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [needsBootstrap, storageKey, pagePath, summariesUrl, skipSummary, durable]);

  const initial = useMemo(
    () => (seedMessages ?? bootstrap)?.map(toThreadMessage),
    [seedMessages, bootstrap],
  );
  if (!initial) return null;
  return (
    <DocChatRuntimeInner context={context} initialMessages={initial}>
      {children}
    </DocChatRuntimeInner>
  );
}
