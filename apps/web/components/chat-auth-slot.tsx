'use client';

import type { AuthSessionStatus } from '@acongm-peng/auth-client';

export const ChatAccountError = ({ status, error, retry }: {
  status: AuthSessionStatus;
  error?: string | null;
  retry: () => void;
}) => {
  if (status !== 'error') return null;
  return (
    <div className="acongm-chat-auth-error">
      <p>{error || '无法准备访客会话'}</p>
      <button type="button" onClick={retry}>
        重试
      </button>
    </div>
  );
};
