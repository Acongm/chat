'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles } from '@acongm-peng/platform-header/icons';
import { useChatUi } from './ChatUiProvider';

export type ChatTriggerProps = {
  label?: string;
  loading?: boolean;
  title?: string;
};

/**
 * FAB portal 到 body；入场动画 + 轻脉冲提示可点。
 */
export function ChatTrigger({
  label = 'AI 助手',
  loading = false,
  title = 'AI 阅读助手',
}: ChatTriggerProps) {
  const { active, open, togglePanel, portalContainer } = useChatUi();
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (!active || !mounted || (open && !loading)) return null;

  return createPortal(
    <button
      type="button"
      className={`acongm-chat-fab${entered ? ' is-entered' : ''}`}
      title={title}
      aria-label={loading ? '关闭助手' : `打开 ${title}`}
      aria-busy={loading}
      onClick={togglePanel}
    >
      <span className="acongm-chat-fab__glow" aria-hidden />
      <span className="acongm-chat-fab__icon-wrap" aria-hidden>
        <Sparkles className="acongm-chat-fab__icon" />
      </span>
      <span className="acongm-chat-fab__text">{label}</span>
    </button>,
    portalContainer ?? document.body,
  );
}
