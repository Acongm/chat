'use client';

import { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthAccountButton } from '@acongm-peng/auth-client';
import { PlatformBar, useChatProjectActive } from './platform-bar';
import { ChatWorkspaceContent, type ChatWorkspaceAppProps } from './chat-workspace-app';

export const ChatWorkspaceApp = (props: ChatWorkspaceAppProps) => {
  const router = useRouter();
  const active = useChatProjectActive();
  const searchParams = useSearchParams();
  const navigate = useCallback((path: string, replace = false) => {
    if (replace) window.history.replaceState(null, '', path);
    else router.push(path);
  }, [router]);
  return (
    <ChatWorkspaceContent
      {...props}
      active={active}
      apiBase="/api"
      navigate={navigate}
      searchParams={searchParams}
      renderHeader={(account) => (
        <PlatformBar actions={account && <AuthAccountButton variant="icon" menu {...account} />} />
      )}
    />
  );
};
