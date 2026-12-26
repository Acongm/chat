import { PlatformHeader } from '@acongm-peng/platform-header';
import type { ReactNode } from 'react';
import '@acongm-peng/platform-header/style.css';

const urls = {
  home: process.env.NEXT_PUBLIC_SHELL_URL || 'https://acongm.com/',
  docs: process.env.NEXT_PUBLIC_DOCS_URL || 'https://doc.acongm.com/',
  chat: process.env.NEXT_PUBLIC_CHAT_URL || 'https://chat.acongm.com/',
};

export const PlatformBar = ({ actions, current }: {
  actions: ReactNode;
  current: 'chat';
}) => <PlatformHeader current={current} urls={urls} logo="/platform-logo.jpg" actions={actions} />;
