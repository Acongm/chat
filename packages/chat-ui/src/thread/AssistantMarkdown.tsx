'use client';

import { useAuiState } from '@assistant-ui/react';
import { MarkdownTextPrimitive } from '@assistant-ui/react-markdown';
import remarkGfm from 'remark-gfm';

export default function AssistantMarkdown() {
  const running = useAuiState((s) => s.message.status?.type === 'running');
  return (
    <MarkdownTextPrimitive
      remarkPlugins={[remarkGfm]}
      className={running ? 'acongm-gpt-md is-streaming' : 'acongm-gpt-md'}
    />
  );
}
