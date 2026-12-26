'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PlatformHeader, PlatformThemeSwitch } from '@acongm-peng/platform-header';
import { useShellFrame } from '@acongm-peng/platform-header-legacy/bridge';
import '@acongm-peng/platform-header/style.css';
import { setTheme } from '@acongm-peng/platform-header/theme';
import { useChatHeaderTheme } from './use-chat-header-theme';

const ChatFrame = createContext<ReturnType<typeof useShellFrame> | null>(null);
export const useChatProjectActive = () => useContext(ChatFrame)?.project === 'chat';

const home = process.env.NEXT_PUBLIC_SHELL_URL || 'https://acongm.com/';
const urls = { home, docs: new URL('/doc/core', home).href, chat: new URL('/chat', home).href };

// 首页与会话页切换会重新挂载工作区，握手由共享布局持有。
export const ChatFrameProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const frame = useShellFrame({
    app: 'chat',
    replace: router.replace,
    setTheme(theme) {
      setTheme(theme);
      window.dispatchEvent(new Event('acongm-theme-applied'));
    },
  });
  return <ChatFrame value={frame}>{children}</ChatFrame>;
};

export const PlatformBar = ({ actions }: { actions: ReactNode }) => {
  const frame = useContext(ChatFrame);
  if (!frame) throw new Error('PlatformBar requires ChatFrameProvider');
  const { embedded, hosted, notify, openProject } = frame;
  const pathname = usePathname();
  const search = useSearchParams();
  const theme = useChatHeaderTheme();
  useEffect(notify, [notify, pathname, search]);

  if (hosted) return null;
  return (
    <PlatformHeader
      current="chat"
      urls={embedded ? { ...urls, edu: 'https://edu.acongm.com/' } : urls}
      logo="/platform-logo.jpg"
      actions={
        <>
          {actions}
          <PlatformThemeSwitch {...theme} />
        </>
      }
      onProjectChange={openProject}
      onHome={() => openProject('portal')}
    />
  );
};
