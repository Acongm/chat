'use client';

import { useEffect, useMemo } from 'react';
import type { ArticleIndexEntry, KnowledgeRef, KnowledgeSearchHit } from '@acongm-peng/kb-catalog';
import type { ChatUiMessage } from '@acongm-peng/chat-sdk';
import { useArticleIndex } from './integration/use-article-index';
import { ChatDrawer, type ChatDrawerThreadProps } from './ChatDrawer';
import { ChatTrigger } from './ChatTrigger';
import { ChatUiProvider, useChatUi, type ChatSurface } from './ChatUiProvider';
import { KnowledgeMentionMenu } from './knowledge/KnowledgeMentionMenu';
import { KnowledgeUiProvider, useKnowledgeUi } from './knowledge/KnowledgeUiContext';
import type { DocChatContext } from './types';

export type DocsChatShellProps = ChatSurface & {
  context: DocChatContext;
  seedMessages?: ChatUiMessage[] | null;
  onOpenChange?: (open: boolean) => void;
  chips?: KnowledgeRef[];
  onChipsChange?: (chips: KnowledgeRef[]) => void;
  /** 按当前 @/+ 查询返回知识命中（宿主注入 catalog 搜索） */
  resolveMentionHits?: (query: string, articles?: ArticleIndexEntry[]) => KnowledgeSearchHit[];
  mentionHits?: KnowledgeSearchHit[];
  onSelect?: (ref: KnowledgeRef) => void;
} & ChatDrawerThreadProps;

function DocsChatShellContent({
  context,
  seedMessages,
  mentionHits,
  resolveMentionHits,
  onSelect,
  onOpenChange,
  placeholder,
  notice,
  composerDisabled,
  hasOlderMessages,
  loadingOlder,
  onLoadOlderMessages,
}: Pick<
  DocsChatShellProps,
  | 'context'
  | 'seedMessages'
  | 'mentionHits'
  | 'resolveMentionHits'
  | 'onSelect'
  | 'onOpenChange'
  | 'placeholder'
  | 'notice'
  | 'composerDisabled'
  | 'hasOlderMessages'
  | 'loadingOlder'
  | 'onLoadOlderMessages'
>) {
  const { mention, toggleChip, closeMention, openAttachPicker } = useKnowledgeUi();
  const { open, openPanel, active, portalContainer } = useChatUi();

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!active) return;
    const root = portalContainer ?? document.documentElement;
    const events = portalContainer ?? window;
    root.classList.add('acongm-chat-ready');
    const onAssociate = () => {
      openPanel();
      openAttachPicker();
    };
    events.addEventListener('acongm-chat-associate', onAssociate);
    return () => {
      root.classList.remove('acongm-chat-ready');
      events.removeEventListener('acongm-chat-associate', onAssociate);
    };
  }, [active, portalContainer, openPanel, openAttachPicker]);

  const handleSelect = (ref: KnowledgeRef) => {
    toggleChip(ref);
    onSelect?.(ref);
    closeMention();
  };

  const articles = useArticleIndex(context.summariesUrl, mention.open);
  const hits = useMemo(() => {
    if (!mention.open) return [];
    return resolveMentionHits?.(mention.query, articles) ?? mentionHits ?? [];
  }, [mention.open, mention.query, articles, resolveMentionHits, mentionHits]);

  return (
    <>
      <ChatTrigger />
      <ChatDrawer
        context={context}
        seedMessages={seedMessages}
        placeholder={placeholder}
        notice={notice}
        composerDisabled={composerDisabled}
        hasOlderMessages={hasOlderMessages}
        loadingOlder={loadingOlder}
        onLoadOlderMessages={onLoadOlderMessages}
      />
      <KnowledgeMentionMenu
        open={mention.open}
        query={mention.query}
        source={mention.source}
        hits={hits}
        onSelect={handleSelect}
        onClose={closeMention}
      />
    </>
  );
}

/**
 * 文档站嵌入入口：Provider + FAB + Drawer（assistant-ui Thread）。
 * 宿主负责根据路由构造 DocChatContext（pagePath / moduleKey）。
 */
export function DocsChatShell({
  portalContainer,
  active,
  context,
  seedMessages,
  chips,
  onChipsChange,
  mentionHits,
  resolveMentionHits,
  onSelect,
  onOpenChange,
  placeholder,
  notice,
  composerDisabled,
  hasOlderMessages,
  loadingOlder,
  onLoadOlderMessages,
}: DocsChatShellProps) {
  return (
    <ChatUiProvider defaultMode="drawer" portalContainer={portalContainer} active={active}>
      <KnowledgeUiProvider chips={chips} onChipsChange={onChipsChange}>
        <DocsChatShellContent
          context={context}
          seedMessages={seedMessages}
          mentionHits={mentionHits}
          resolveMentionHits={resolveMentionHits}
          onSelect={onSelect}
          onOpenChange={onOpenChange}
          placeholder={placeholder}
          notice={notice}
          composerDisabled={composerDisabled}
          hasOlderMessages={hasOlderMessages}
          loadingOlder={loadingOlder}
          onLoadOlderMessages={onLoadOlderMessages}
        />
      </KnowledgeUiProvider>
    </ChatUiProvider>
  );
}
