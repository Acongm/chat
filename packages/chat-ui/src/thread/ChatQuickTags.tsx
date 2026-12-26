'use client';

import {
  CHAT_V1_TAGS,
  deriveTagOptions,
  insertChatTag,
  type ChatTagKey,
} from '@acongm-peng/chat-sdk/composer';
import { useChatSurface } from '../ChatUiProvider';
import { Select } from '@base-ui/react/select';
import type { ChatModelId } from '@acongm-peng/chat-sdk';
import { Check, ChevronDown } from 'lucide-react';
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
        <Select.Root<ChatModelId>
          key={String(active)}
          items={models}
          modal={false}
          value={selection.model}
          disabled={disabled || isDisabled}
          onValueChange={(next) => {
            if (next !== null) selection.onModelChange(next);
          }}
        >
          <Select.Trigger aria-label="DeepSeek 模型" className="acongm-gpt-model">
            <Select.Value />
            <Select.Icon><ChevronDown size={14} aria-hidden /></Select.Icon>
          </Select.Trigger>
          <Select.Portal container={portalContainer}>
            <Select.Positioner
              className="acongm-gpt-model-positioner"
              side="top"
              align="start"
              sideOffset={6}
              collisionPadding={8}
              alignItemWithTrigger={false}
            >
              <Select.Popup className="acongm-gpt-model-popup">
                <Select.List>
                  {models.map(({ value, label }) => (
                    <Select.Item className="acongm-gpt-model-item" key={value} value={value} label={label}>
                      <Select.ItemText>{label}</Select.ItemText>
                      <Select.ItemIndicator><Check size={14} aria-hidden /></Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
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
