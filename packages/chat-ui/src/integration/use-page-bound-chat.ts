'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChatStreamError,
  type ChatHistoryPage,
  type ChatUiMessage,
  type ChatBinding,
  type PrepareChatIdentity,
  startChat,
  getChatV2,
  loadOlderChatPage,
  projectChatHistory,
  type ChatV2RequestOptions,
} from '@acongm-peng/chat-sdk';

export type UsePageBoundChatOptions = {
  /** 宿主可以在抽屉首次打开后才启用历史恢复。 */
  enabled?: boolean;
  userId?: string | null;
  accessToken?: string | null;
  pagePath: string;
  moduleKey?: string | null;
  /** localStorage key, or builder used after first-send guest auth. */
  pointerKey: string | ((userId: string) => string);
  chatsBaseUrl?: string;
  title?: string;
  chips?: Array<{ title?: string; pagePath?: string; moduleKey?: string }>;
  metadata?: Record<string, unknown>;
  /** Create guest auth on first send instead of page view. */
  prepareAuth?: PrepareChatIdentity;
};

export type UsePageBoundChatResult = {
  chatId: string | null;
  seedMessages: ChatUiMessage[] | null;
  ready: boolean;
  retryRestore: () => void;
  restoreError: string | null;
  hasOlderMessages: boolean;
  loadingOlder: boolean;
  loadOlderMessages: () => Promise<void>;
  binding: ChatBinding;
  ensureChat: ChatBinding['ensureChat'];
  persistPointer: (nextChatId: string, uid?: string | null) => void;
};

export function usePageBoundChat(options: UsePageBoundChatOptions): UsePageBoundChatResult {
  const {
    enabled = true,
    userId,
    accessToken,
    pagePath,
    moduleKey,
    pointerKey,
    chatsBaseUrl = '/api/chats',
    title,
    chips = [],
    metadata,
    prepareAuth,
  } = options;

  const pointerKeyRef = useRef(pointerKey);
  pointerKeyRef.current = pointerKey;
  const prepareAuthRef = useRef(prepareAuth);
  prepareAuthRef.current = prepareAuth;

  const resolvePointerKey = useCallback((uid: string | null | undefined): string => {
    if (!uid) return '';
    const key = pointerKeyRef.current;
    return typeof key === 'function' ? key(uid) : key;
  }, []);

  const scope = useMemo(() => ({ pagePath, userId }), [pagePath, userId]);
  const currentScope = useRef(scope);
  currentScope.current = scope;
  const [restoredScope, setRestoredScope] = useState(scope);
  const [restoredChatId, setChatId] = useState<string | null>(null);
  const [restoredHistory, setHistory] = useState<ChatHistoryPage | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retryRestore = useCallback(() => setAttempt((value) => value + 1), []);
  const [restored, setReady] = useState(false);
  const current = enabled && restoredScope === scope;
  const chatId = current ? restoredChatId : null;
  const history = current ? restoredHistory : null;
  const ready = current && restored;
  const [restoreError, setRestoreError] = useState<string | null>(null);
  const [loadingOlder, setLoadingOlder] = useState(false);

  const requestOptions = useMemo<ChatV2RequestOptions>(
    () => ({
      baseUrl: chatsBaseUrl,
      accessToken: accessToken || undefined,
    }),
    [accessToken, chatsBaseUrl],
  );

  const pageGeneration = useRef(0);
  useEffect(() => {
    pageGeneration.current += 1;
    setLoadingOlder(false);
    let cancelled = false;
    setRestoredScope(scope);
    setChatId(null);
    setHistory(null);
    setReady(false);
    setRestoreError(null);

    if (!enabled) return;
    if (!userId || !accessToken) {
      setReady(true);
      return;
    }

    const stored = localStorage.getItem(resolvePointerKey(userId))?.trim();
    if (!stored) {
      setReady(true);
      return;
    }

    void getChatV2(stored, requestOptions)
      .then((detail) => {
        if (cancelled) return;
        if (
          detail.chat.userId !== userId ||
          (detail.chat.pagePath && detail.chat.pagePath !== pagePath)
        ) {
          localStorage.removeItem(resolvePointerKey(userId));
          setReady(true);
          return;
        }
        setChatId(detail.chat.id);
        setHistory(projectChatHistory(detail.messages, detail.prevCursor));
        setReady(true);
      })
      .catch((error) => {
        if (cancelled) return;
        if (error instanceof ChatStreamError && error.status === 404) {
          localStorage.removeItem(resolvePointerKey(userId));
          setReady(true);
          return;
        }

        setRestoreError(
          error instanceof Error ? error.message : '会话历史恢复失败，请稍后重试。',
        );
        setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, scope, userId, accessToken, pagePath, pointerKey, requestOptions, attempt]);

  const persistPointer = useCallback(
    (nextChatId: string, uid?: string | null) => {
      const key = resolvePointerKey(uid ?? userId);
      if (key) localStorage.setItem(key, nextChatId);
      setChatId(nextChatId);
    },
    [resolvePointerKey, userId],
  );

  const loadOlderMessages = useCallback(async () => {
    if (!userId || !chatId || !history?.prevCursor || loadingOlder) return;
    const generation = pageGeneration.current;
    setLoadingOlder(true);
    try {
      const older = await loadOlderChatPage(chatId, history, {
        ...requestOptions, expectedUserId: userId,
      });
      if (generation !== pageGeneration.current) return;
      setHistory(older);
    } catch (error) {
      if (generation === pageGeneration.current) {
        setRestoreError(
          error instanceof Error ? error.message : '会话历史恢复失败，请稍后重试。',
        );
      }
    } finally {
      if (generation === pageGeneration.current) setLoadingOlder(false);
    }
  }, [userId, chatId, history, loadingOlder, requestOptions]);

  const ensureChat = useCallback<ChatBinding['ensureChat']>(
    async (input) => {
      if (!ready) throw new Error('正在加载会话历史…');
      if (restoreError) {
        throw new Error(`无法恢复已有会话：${restoreError}`);
      }
      if (chatId) return chatId;

      const primary = chips[0];
      const { chat, accessToken: token } = await startChat(
        {
          title: input?.title?.trim().slice(0, 80) || primary?.title || title || undefined,
          pagePath,
          moduleKey: moduleKey || undefined,
          metadata,
        },
        {
          baseUrl: chatsBaseUrl,
          userId,
          accessToken,
          prepareAuth: prepareAuthRef.current,
          signal: input?.signal,
          unavailableMessage: '安全会话尚未准备完成，请稍后重试。',
        },
      );
      const owner = currentScope.current;
      if (
        owner.pagePath !== pagePath ||
        ((userId || owner.userId) && owner.userId !== chat.userId)
      ) {
        throw new DOMException('AbortError', 'AbortError');
      }
      persistPointer(chat.id, chat.userId);
      return { chatId: chat.id, accessToken: token };
    },
    [
      accessToken,
      chatId,
      chatsBaseUrl,
      chips,
      moduleKey,
      pagePath,
      persistPointer,
      ready,
      metadata,
      restoreError,
      title,
      userId,
    ],
  );

  const binding = useMemo<ChatBinding>(() => ({
    chatId: chatId ?? undefined, accessToken, chatsBaseUrl, ensureChat,
  }), [chatId, accessToken, chatsBaseUrl, ensureChat]);

  return {
    binding,
    chatId,
    seedMessages: history?.messages ?? null,
    ready,
    retryRestore,
    restoreError,
    hasOlderMessages: Boolean(history?.prevCursor),
    loadingOlder,
    loadOlderMessages,
    ensureChat,
    persistPointer,
  };
}
