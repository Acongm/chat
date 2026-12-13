'use client';

import {
  CHAT_V1_TAGS,
  deriveTagOptions,
  insertChatTag,
  type ChatTagKey,
} from '@acongm-peng/agent-session-sdk';
import { ChevronDown } from 'lucide-react';
import { useDocChatConfig } from '../runtime/DocChatConfigContext';
import { useAui, useAuiState } from '@assistant-ui/react';

function isTagActive(key: ChatTagKey, value: string): boolean {
  const tag = CHAT_V1_TAGS.find((item) => item.key === key);
  if (!tag) return false;
  if (key === 'web') return deriveTagOptions(value).enableWebSearch;
  return value.includes(tag.prefix);
}

export function ChatQuickTags({ disabled = false }: { disabled?: boolean }) {
  const aui = useAui();
  const selection = useDocChatConfig();
  const value = useAuiState((state) => state.composer.text);
  const isDisabled = useAuiState((state) => state.thread.isDisabled || state.thread.isRunning);

  return (
    <div className="acongm-gpt-composer__tags" role="group" aria-label="快捷指令">
      {selection && (
        <label className="acongm-gpt-model">
          <select
            aria-label="DeepSeek 模型"
            value={selection.model}
            disabled={disabled || isDisabled}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (value === 'deepseek-flash' || value === 'deepseek-v4-pro') {
                selection.onModelChange(value);
              }
            }}
          >
            <option value="deepseek-flash">DeepSeek Flash</option>
            <option value="deepseek-v4-pro">DeepSeek Pro · 思考</option>
          </select>
          <ChevronDown size={14} aria-hidden />
        </label>
      )}
      {CHAT_V1_TAGS.map((tag) => (
        <button
          key={tag.key}
          type="button"
          className={isTagActive(tag.key, value) ? 'is-active' : undefined}
          disabled={disabled || isDisabled}
          onClick={() => aui.composer.setText(insertChatTag(value, tag.key))}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
