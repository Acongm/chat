'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PlatformHeader } from '@acongm-peng/platform-header';
import { useShellFrame } from '@acongm-peng/platform-header/bridge';
import '@acongm-peng/platform-header/style.css';
import { setTheme } from '@/lib/theme';

const home = process.env.NEXT_PUBLIC_SHELL_URL || 'https://acongm.com/';
const urls = { home, docs: new URL('/doc/core', home).href, chat: new URL('/chat', home).href };

// Subscribe after the handshake so standalone static pages remain prerenderable.
const FrameLocation = ({ notify }: { notify: () => void }) => {
  const pathname = usePathname();
  const search = useSearchParams();
  useEffect(notify, [notify, pathname, search]);
  return null;
};

export const PlatformBar = ({ actions, current }: {
  actions: ReactNode;
  current: 'chat';
}) => {
  const router = useRouter();
  const { embedded, notify, openProject } = useShellFrame({
    app: current,
    replace: router.replace,
    setTheme(theme) {
      setTheme(theme);
      window.dispatchEvent(new Event('acongm-theme-applied'));
    },
  });
  return (
    <>
      {embedded && <FrameLocation notify={notify} />}
      <PlatformHeader
        current={current}
        urls={embedded ? { ...urls, edu: 'https://edu.acongm.com/' } : urls}
        logo="/platform-logo.jpg"
        actions={actions}
        onProjectChange={openProject}
        onHome={() => openProject('portal')}
      />
    </>
  );
};
