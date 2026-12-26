'use client';

import { useEffect, useMemo } from 'react';
import type { ArticleIndexEntry, KnowledgeRef, KnowledgeSearchHit } from '@acongm-peng/kb-catalog';
import type { ChatUiMessage } from '@acongm-peng/chat-sdk';
import { useArticleIndex } from './integration/use-article-index';
import { ChatDrawer, type ChatDrawerThreadProps } from './ChatDrawer';
import { ChatTrigger } from './ChatTrigger';
import { ChatUiProvider, useChatUi } from './ChatUiProvider';
import { KnowledgeMentionMenu } from './knowledge/KnowledgeMentionMenu';
import { KnowledgeUiProvider, useKnowledgeUi } from './knowledge/KnowledgeUiContext';
import type { DocChatContext } from './types';

export type DocsChatShellProps = {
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
  const { open, openPanel } = useChatUi();

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    document.documentElement.classList.add('acongm-chat-ready');
    const onAssociate = () => {
      openPanel();
      openAttachPicker();
    };
    window.addEventListener('acongm-chat-associate', onAssociate);
    return () => {
      document.documentElement.classList.remove('acongm-chat-ready');
      window.removeEventListener('acongm-chat-associate', onAssociate);
    };
  }, [openPanel, openAttachPicker]);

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
    <ChatUiProvider defaultMode="drawer">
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
