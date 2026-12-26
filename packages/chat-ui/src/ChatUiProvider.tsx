'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ChatLayoutMode = 'drawer' | 'fullscreen';

/** 同页多实例的浮层和快捷键只作用于各自的容器。独立站默认使用文档。 */
export type ChatSurface = {
  portalContainer?: HTMLElement;
  active?: boolean;
};

type ChatUiContextValue = ChatSurface & {
  open: boolean;
  mode: ChatLayoutMode;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
  setMode: (mode: ChatLayoutMode) => void;
};

const ChatUiContext = createContext<ChatUiContextValue | null>(null);

export type ChatUiProviderProps = ChatSurface & {
  children: ReactNode;
  defaultMode?: ChatLayoutMode;
};

export function ChatUiProvider({
  children,
  defaultMode = 'drawer',
  portalContainer,
  active = true,
}: ChatUiProviderProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ChatLayoutMode>(defaultMode);

  const openPanel = useCallback(() => setOpen(true), []);
  const closePanel = useCallback(() => setOpen(false), []);
  const togglePanel = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    if (!active || !open || mode !== 'drawer') return;
    const root = portalContainer ?? document.documentElement;
    root.classList.add('acongm-chat-open');
    return () => root.classList.remove('acongm-chat-open');
  }, [active, open, mode, portalContainer]);

  const value = useMemo(
    () => ({
      open,
      mode,
      portalContainer,
      active,
      openPanel,
      closePanel,
      togglePanel,
      setMode,
    }),
    [open, mode, portalContainer, active, openPanel, closePanel, togglePanel],
  );

  return (
    <ChatUiContext.Provider value={value}>{children}</ChatUiContext.Provider>
  );
}

// 展示组件可以脱离 ChatUiProvider 单独使用。
export const useChatSurface = (): ChatSurface => useContext(ChatUiContext) ?? {};

export function useChatUi(): ChatUiContextValue {
  const ctx = useContext(ChatUiContext);
  if (!ctx) {
    throw new Error('useChatUi must be used within ChatUiProvider');
  }
  return ctx;
}
