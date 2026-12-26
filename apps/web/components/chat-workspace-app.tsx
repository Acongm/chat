'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ChatFullscreen,
  type DocChatContext,
  useArticleIndex,
  useChatModelPreference,
  useChatThreads,
} from '@acongm-peng/chat-ui/react';
import { ChatRetryNotice } from '@acongm-peng/chat-ui/retry';
import {
  ChatUiProvider,
  ChatWorkspace,
  KnowledgeMentionMenu,
  ThreadSidebar,
  useKnowledgeUi,
} from '@acongm-peng/chat-ui/ui';
import {
  resolveChatV1Context,
  primaryKnowledgeRef,
  resolveKnowledgeFromUrl,
  searchKnowledgeCatalog,
  type DocModulesRegistry,
  type KnowledgeRef,
} from '@acongm-peng/kb-catalog';
import { getUserSettings, useSession } from '@acongm-peng/auth-client';
import { ChatAgentSettings } from '@/components/chat-agent-settings';

export type ChatWorkspaceAppProps = {
  registry: DocModulesRegistry;
  isolation: {
    allowedDomains: string[];
    allowedModules: string[];
  };
  summariesUrl: string;
  emptyTitle: string;
  chat: {
    historyMode: 'short' | 'long';
    callSourcePrefix: string;
  };
  initialThreadId?: string | null;
};

type WorkspaceProps = ChatWorkspaceAppProps & {
  apiBase: string;
  searchParams: Pick<URLSearchParams, 'get'>;
  navigate: (path: string, replace?: boolean) => void;
  renderHeader?: (account: { logoutReturnTo: string; onSignedOut: () => void } | null) => ReactNode;
  portalContainer?: HTMLElement;
  active?: boolean;
};

function chipsQuery(chips: KnowledgeRef[]): string {
  const params = new URLSearchParams();
  const primary = primaryKnowledgeRef(chips);
  if (primary?.moduleKey) params.set('module', primary.moduleKey);
  if (primary?.pagePath) {
    const parts = primary.pagePath
      .replace(/^\//, '')
      .replace(/\.mdx?$/i, '')
      .split('/')
      .filter(Boolean);
    if (parts.length > 1) {
      params.set('slug', parts.slice(1).join('/'));
    }
  }
  if (primary?.domainId) params.set('domain', primary.domainId);
  if (primary?.title) params.set('title', primary.title);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

function MentionOverlay({
  registry,
  isolation,
  summariesUrl,
}: {
  registry: DocModulesRegistry;
  isolation: ChatWorkspaceAppProps['isolation'];
  summariesUrl: string;
}) {
  const { mention, closeMention, toggleChip } = useKnowledgeUi();
  const articles = useArticleIndex(summariesUrl, mention.open);
  const mentionHits = useMemo(() => {
    if (!mention.open) return [];
    return searchKnowledgeCatalog({
      registry,
      isolation,
      articles,
      query: mention.query,
      limit: 16,
    });
  }, [registry, isolation, articles, mention.open, mention.query]);

  if (!mention.open) return null;
  return (
    <KnowledgeMentionMenu
      open={mention.open}
      query={mention.query}
      source={mention.source}
      hits={mentionHits}
      onClose={closeMention}
      onSelect={(ref) => {
        toggleChip(ref);
        closeMention();
      }}
    />
  );
}

const AUTH_BOOTSTRAP_TIMEOUT_MS = 12_000;

function WorkspaceInner({
  registry,
  isolation,
  summariesUrl,
  emptyTitle,
  chat,
  initialThreadId = null,
  apiBase,
  searchParams,
  navigate,
  renderHeader,
  active,
  auth,
}: WorkspaceProps & { auth: ReturnType<typeof useSession> }) {
  const { accessToken, userId, status: authStatus, ensureGuestAuth } = auth;
  const modelPreference = useChatModelPreference({
    active,
    enabled: authStatus === 'authenticated',
    userId,
    accessToken,
    baseUrl: apiBase + '/user',
    getUserSettings,
  });
  const [authBootstrapTimedOut, setAuthBootstrapTimedOut] = useState(false);
  useEffect(() => {
    if (authStatus !== 'restoring') {
      setAuthBootstrapTimedOut(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setAuthBootstrapTimedOut(true);
    }, AUTH_BOOTSTRAP_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [authStatus]);

  const prepareAuth = useCallback(async () => {
    const session = await ensureGuestAuth();
    if (!session?.user.id || !session.access_token) return null;
    return { userId: session.user.id, accessToken: session.access_token };
  }, [ensureGuestAuth]);

  const [runtimeKey, setRuntimeKey] = useState(() =>
    initialThreadId ? `chat:${initialThreadId}` : `draft-${Date.now()}`,
  );

  const initialChips = useMemo(
    () =>
      resolveKnowledgeFromUrl(registry, {
        module: searchParams.get('module') ?? undefined,
        slug: searchParams.get('slug') ?? undefined,
        title: searchParams.get('title') ?? undefined,
        domain: searchParams.get('domain') ?? undefined,
      }),
    [registry, searchParams],
  );

  const [chips, setChips] = useState<KnowledgeRef[]>(initialChips);

  const knowledge = resolveChatV1Context(chips);
  const threads = useChatThreads({
    pagePath: knowledge.moduleKey === '_general' ? undefined : knowledge.pagePath,
    moduleKey: knowledge.moduleKey === '_general' ? undefined : knowledge.moduleKey,
    chatsBaseUrl: apiBase + '/chats',
    onChatCreated(id) {
      // 首轮流式输出期间只替换地址，保留正在生成回复的运行时。
      navigate(`/t/${id}${chipsQuery(chips)}`, true);
    },
    accessToken,
    identityKey: userId,
    initialThreadId,
    prepareAuth,
  });

  const navigateWithChips = useCallback(
    (path: string, nextChips: KnowledgeRef[]) => {
      const qs = chipsQuery(nextChips);
      navigate(`${path}${qs}`);
    },
    [navigate],
  );

  const syncUrl = useCallback(
    (next: KnowledgeRef[]) => {
      setChips(next);
      const path = threads.activeThreadId ? `/t/${threads.activeThreadId}` : '/';
      navigateWithChips(path, next);
    },
    [navigateWithChips, threads.activeThreadId],
  );

  const context: DocChatContext = {
    ...knowledge,
    ...threads.binding,
    runtimeKey,
    summariesUrl,
    ...modelPreference,
    defaultScope: knowledge.scope,
    historyMode: chat.historyMode,
    callSourcePrefix: chat.callSourcePrefix,
  };

  const composerDisabled =
    authStatus === 'error' ||
    (Boolean(threads.activeThreadId) &&
      (threads.seedStatus === 'loading' || (!threads.seedMessages && !!threads.historyError)));

  const composerPlaceholder = useMemo(() => {
    if (authStatus === 'restoring' && !authBootstrapTimedOut) {
      return '正在准备安全会话…';
    }
    if (authStatus === 'restoring' && authBootstrapTimedOut) {
      return '会话准备较慢，可直接输入；发送时会重试。';
    }
    if (authStatus === 'error') {
      return '访客会话准备失败，请在侧栏重试或先登录。';
    }
    if (threads.activeThreadId && threads.seedStatus === 'loading') {
      return '正在加载会话历史…';
    }
    if (threads.historyError) {
      return threads.historyError;
    }
    return '有什么可以帮忙的？输入 @ 引用知识…';
  }, [
    authBootstrapTimedOut,
    authStatus,
    threads.activeThreadId,
    threads.historyError,
    threads.seedStatus,
  ]);

  const handleNewThread = () => {
    // 从历史页返回首页会重建整个工作区，避免过渡期间展示一个马上被卸载的空草稿。
    if (!initialThreadId) {
      threads.clearActive();
      setRuntimeKey(`draft-${Date.now()}`);
    }
    navigateWithChips('/', chips);
  };

  const handleDeleteThread = async (id: string) => {
    const wasActive = threads.activeThreadId === id;
    await threads.removeThread(id);
    if (wasActive) {
      setRuntimeKey(`draft-${Date.now()}`);
      navigateWithChips('/', chips);
    }
  };

  const handleSignedOut = useCallback(() => {
    threads.clearActive();
    setRuntimeKey(`draft-${Date.now()}`);
    navigateWithChips('/', chips);
  }, [chips, navigateWithChips, threads.clearActive]);

  return (
    <>
    {renderHeader?.(auth.status === 'error' ? null : {
      logoutReturnTo: '/' + chipsQuery(chips),
      onSignedOut: handleSignedOut,
    })}
    <ChatWorkspace
      preset="siteFocus"
      emptyTitle={emptyTitle}
      contextChips={chips}
      onContextChipsChange={syncUrl}
      threadSidebarContent={
        <ThreadSidebar
          threads={threads.threads}
          activeThreadId={threads.activeThreadId}
          loading={threads.loading}
          refreshing={threads.refreshing}
          loadingMore={threads.loadingMore}
          hasMore={threads.hasMore}
          error={threads.sidebarError}
          settingsSlot={<ChatAgentSettings session={auth} baseUrl={apiBase + '/user'} />}
          authSlot={auth.status === 'error' && (
            <ChatRetryNotice
              className="acongm-chat-auth-error"
              message={auth.error || '无法准备访客会话'}
              onRetry={auth.retry}
            />
          )}
          onNewThread={handleNewThread}
          onSelectThread={(id) => {
            if (id === threads.activeThreadId) {
              if (threads.historyError) void threads.selectThread(id);
              return;
            }
            navigateWithChips(`/t/${id}`, chips);
          }}
          onDeleteThread={(id) => {
            void handleDeleteThread(id);
          }}
          onRefresh={() => {
            void threads.refresh();
          }}
          onLoadMore={() => {
            void threads.loadMore();
          }}
        />
      }
      main={
        <ChatFullscreen
          key={runtimeKey}
          context={context}
          forceOpen
          seedMessages={
            // preserveSeed 时 null 必须原样下传；不要制造新的 [] 引用触发 runtime seed reset。
            threads.activeThreadId ? threads.seedMessages : null
          }
          emptyTitle={emptyTitle}
          placeholder={composerPlaceholder}
          composerDisabled={composerDisabled}
          hasOlderMessages={threads.hasOlderMessages}
          loadingOlder={threads.loadingOlder}
          onLoadOlderMessages={() => {
            void threads.loadOlderMessages();
          }}
        />
      }
      overlay={
        <MentionOverlay registry={registry} isolation={isolation} summariesUrl={summariesUrl} />
      }
    />
    </>
  );
}

/**
 * __CUSTOM__TAG__
 * @purpose 已有身份切换或退出时清除旧草稿、选择、消息和缓存。
 * @reason 首次发送才获取匿名身份，空身份升级必须保留正在运行的首轮对话。
 */
export function ChatWorkspaceContent(props: WorkspaceProps) {
  const auth = useSession();
  const [owner, setOwner] = useState({ userId: auth.userId, version: 0 });
  if (owner.userId !== auth.userId) {
    setOwner({ userId: auth.userId, version: owner.userId ? owner.version + 1 : owner.version });
  }
  return (
    <ChatUiProvider key={owner.version} defaultMode="fullscreen" portalContainer={props.portalContainer} active={props.active}>
      <WorkspaceInner {...props} auth={auth} />
    </ChatUiProvider>
  );
}
