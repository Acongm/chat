'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Drawer from 'rc-drawer';
import { X } from '@acongm-peng/platform-header/icons';
import type { ChatUiMessage } from '@acongm-peng/chat-sdk';
import { DocChatRuntimeProvider } from './runtime/DocChatRuntimeProvider';
import { AssistantThread, type AssistantThreadProps } from './thread/AssistantThread';
import { useChatUi } from './ChatUiProvider';
import { useChatBreakpoints, type ChatBreakpoint } from './workspace/useChatBreakpoints';
import type { DocChatContext } from './types';

export type ChatDrawerThreadProps = Pick<
  AssistantThreadProps,
  | 'placeholder'
  | 'composerDisabled'
  | 'hasOlderMessages'
  | 'loadingOlder'
  | 'onLoadOlderMessages'
> & { notice?: ReactNode };

export type ChatDrawerProps = {
  context: DocChatContext;
  seedMessages?: ChatUiMessage[] | null;
} & ChatDrawerThreadProps;

const drawerLayouts = {
  compact: 'mobile',
  medium: 'tablet',
  wide: 'desktop',
} as const satisfies Record<ChatBreakpoint, string>;

function ChatDrawerPanel({
  context,
  notice,
  onClose,
  placeholder,
  composerDisabled,
  hasOlderMessages,
  loadingOlder,
  onLoadOlderMessages,
}: {
  context: DocChatContext;
  onClose: () => void;
} & ChatDrawerThreadProps) {
  return (
    <div className="acongm-chat-shell">
      <div className="acongm-chat-shell__header">
        <div className="acongm-chat-shell__titles">
          <h3>AI 阅读助手</h3>
          <p title={context.title || '当前文档'}>{context.title || '当前文档'}</p>
        </div>
        <button
          type="button"
          className="acongm-chat-shell__close"
          onClick={onClose}
          title="关闭"
          aria-label="关闭助手"
        >
          <X size={16} aria-hidden />
          <span className="acongm-chat-shell__close-label">关闭</span>
        </button>
      </div>
      {notice}
      <div className="acongm-chat-shell__body">
        <AssistantThread
          placeholder={placeholder}
          composerDisabled={composerDisabled}
          hasOlderMessages={hasOlderMessages}
          loadingOlder={loadingOlder}
          onLoadOlderMessages={onLoadOlderMessages}
        />
      </div>
    </div>
  );
}

/**
 * 文档页嵌入抽屉：基于 rc-drawer（portal + mask + 开关动画）。
 * PC 右侧无遮罩分栏；平板右侧遮罩；手机底部 sheet。
 *
 * 注意：不要把 acongm-aui-root 挂在 rc-drawer 根上——该 class 带纯色 background，
 * 而 rc-drawer 根是 inset:0 全屏层，会整页挡住正文。
 */
export function ChatDrawer({
  context,
  seedMessages = null,
  notice,
  placeholder,
  composerDisabled,
  hasOlderMessages,
  loadingOlder,
  onLoadOlderMessages,
}: ChatDrawerProps) {
  const { open, closePanel, mode, portalContainer, active } = useChatUi();
  const layout = drawerLayouts[useChatBreakpoints()];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || mode !== 'drawer') return null;

  const isMobile = layout === 'mobile';
  const isDesktop = layout === 'desktop';

  return (
    <DocChatRuntimeProvider context={context} seedMessages={seedMessages}>
      <Drawer
        destroyOnClose
        open={active && open}
        onClose={closePanel}
        placement={isMobile ? 'bottom' : 'right'}
        width={isMobile ? '100%' : isDesktop ? 'var(--acongm-chat-width)' : 'min(520px, 88vw)'}
        height={isMobile ? '100dvh' : undefined}
        mask={!isDesktop}
        maskClosable
        keyboard
        getContainer={portalContainer ?? document.body}
        zIndex={1200}
        rootClassName={`acongm-chat-rd is-${layout}`}
        className="acongm-chat-rd__content acongm-chat-root acongm-aui-root"
        maskClassName="acongm-chat-rd__mask"
        styles={{
          mask: {
            background: 'rgba(20, 22, 31, 0.36)',
          },
          wrapper: isDesktop
            ? {
                boxShadow: 'var(--acongm-shadow)',
              }
            : undefined,
        }}
      >
        <ChatDrawerPanel
          context={context}
          notice={notice}
          onClose={closePanel}
          placeholder={placeholder}
          composerDisabled={composerDisabled}
          hasOlderMessages={hasOlderMessages}
          loadingOlder={loadingOlder}
          onLoadOlderMessages={onLoadOlderMessages}
        />
      </Drawer>
    </DocChatRuntimeProvider>
  );
}
