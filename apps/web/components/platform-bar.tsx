'use client';

import type { ReactNode } from 'react';
import { PlatformHeader, PlatformThemeSwitch } from '@acongm-peng/platform-header';
import { openStandaloneProject } from '@acongm-peng/platform-header/remote';
import '@acongm-peng/platform-header/style.css';
import { useChatHeaderTheme } from './use-chat-header-theme';

const home = process.env.NEXT_PUBLIC_SHELL_URL || 'https://acongm.com/';
const urls = { home, life: new URL('/life', home).href, notes: new URL('/notes', home).href, docs: new URL('/doc/core', home).href, chat: new URL('/chat', home).href, edu: 'https://edu.acongm.com/' };

export const PlatformBar = ({ actions }: { actions: ReactNode }) => {
  const theme = useChatHeaderTheme();
  return (
    <PlatformHeader
      current="chat"
      urls={urls}
      logo="/platform-logo.jpg"
      actions={
        <>
          {actions}
          <PlatformThemeSwitch {...theme} />
        </>
      }
      onProjectChange={openStandaloneProject}
      onHome={() => openStandaloneProject('portal')}
    />
  );
};
