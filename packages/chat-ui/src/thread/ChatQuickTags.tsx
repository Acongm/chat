'use client';

import {
  CHAT_V1_TAGS,
  deriveTagOptions,
  insertChatTag,
  type ChatTagKey,
} from '@acongm-peng/chat-sdk/composer';
import { useChatSurface } from '../ChatUiProvider';
import { Select } from '@acongm-peng/base-ui';
import type { ChatModelId } from '@acongm-peng/chat-sdk';
import { useDocChatConfig } from '../runtime/DocChatConfigContext';
import { useAui, useAuiState } from '@assistant-ui/react';

const models = [
  { value: 'deepseek-flash', label: 'DeepSeek Flash' },
  { value: 'deepseek-v4-pro', label: 'DeepSeek Pro · 思考' },
] as const satisfies readonly { value: ChatModelId; label: string }[];

function isTagActive(key: ChatTagKey, value: string): boolean {
  const tag = CHAT_V1_TAGS.find((item) => item.key === key);
  if (!tag) return false;
  if (key === 'web') return deriveTagOptions(value).enableWebSearch;
  return value.includes(tag.prefix);
}

export function ChatQuickTags({ disabled = false }: { disabled?: boolean }) {
  const { portalContainer, active = true } = useChatSurface();
  const aui = useAui();
  const selection = useDocChatConfig();
  const value = useAuiState((state) => state.composer.text);
  const isDisabled = useAuiState((state) => state.thread.isDisabled || state.thread.isRunning);

  return (
    <div className="acongm-gpt-composer__tags" role="group" aria-label="快捷指令">
      {selection && (
        <Select<ChatModelId>
          key={String(active)}
          label="DeepSeek 模型"
          items={models}
          side="top"
          value={selection.model}
          disabled={disabled || isDisabled}
          portalContainer={portalContainer}
          onValueChange={selection.onModelChange}
        />
      )}
      {CHAT_V1_TAGS.map((tag) => (
        <button
          key={tag.key}
          type="button"
          aria-pressed={isTagActive(tag.key, value)}
          disabled={disabled || isDisabled}
          onClick={() => aui.composer.setText(insertChatTag(value, tag.key))}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
