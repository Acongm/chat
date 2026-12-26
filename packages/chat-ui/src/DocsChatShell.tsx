'use client';

import { useEffect, useState } from 'react';
import type { ArticleIndexEntry, KnowledgeRef, KnowledgeSearchHit } from '@acongm-peng/kb-catalog';
import type { ChatUiMessage } from '@acongm-peng/chat-sdk';
import type { ChatDrawerThreadProps } from './ChatDrawer';
import { ChatTrigger } from './ChatTrigger';
import { ChatUiProvider, useChatUi, type ChatSurface } from './ChatUiProvider';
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

/**
 * __CUSTOM__TAG__
 * @purpose 首次打开才加载文档对话，关闭后保留运行时、草稿和当前选择。
 * @reason 加载中的入口可以取消，分包加载失败时仅关闭面板，文档仍可阅读。
 */
const DocsChatShellContent = ({ onOpenChange, ...panelProps }: DocsChatShellProps) => {
  const { openAttachPicker, closeMention } = useKnowledgeUi();
  const { active, portalContainer, open, openPanel, closePanel } = useChatUi();
  const [Panel, setPanel] = useState<typeof import('./DocsChatPanel').DocsChatPanel>();

  useEffect(() => {
    onOpenChange?.(open);
    if (!open) closeMention();
  }, [open, onOpenChange, closeMention]);

  useEffect(() => {
    if (!open || Panel) return;
    let active = true;
    void import('./DocsChatPanel').then(
      ({ DocsChatPanel }) => {
        if (active) setPanel(() => DocsChatPanel);
      },
      (error: unknown) => {
        if (!active) return;
        console.warn('[chat-ui] Could not load document chat', error);
        closePanel();
      },
    );
    return () => { active = false; };
  }, [open, Panel, closePanel]);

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

  return (
    <>
      <ChatTrigger loading={open && !Panel} />
      {Panel && <Panel {...panelProps} />}
    </>
  );
};

/** 文档站嵌入入口，宿主负责根据路由构造 DocChatContext。 */
export const DocsChatShell = ({ chips, onChipsChange, active, portalContainer, ...props }: DocsChatShellProps) => (
  <ChatUiProvider defaultMode="drawer" active={active} portalContainer={portalContainer}>
    <KnowledgeUiProvider chips={chips} onChipsChange={onChipsChange}>
      <DocsChatShellContent {...props} />
    </KnowledgeUiProvider>
  </ChatUiProvider>
);
