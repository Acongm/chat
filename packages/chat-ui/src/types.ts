import type { ChatModelId, ChatRunContext } from '@acongm-peng/chat-sdk';

export type DocChatContext = ChatRunContext & {
  /** 覆盖 summaries JSON 地址 */
  summariesUrl?: string;
  /** 指定会话初始模型，省略时不显示模型选择器。 */
  defaultModel?: ChatModelId;
  /** 持久会话仅提交手选值，未选择时由服务端应用用户配置。 */
  useServerModel?: boolean;
  /**
   * 稳定 runtime 键（chat 站 draft→chat 晋升时保持不变，避免中途 remount）。
   * 未设时回退到 chatId / pagePath。
   */
  runtimeKey?: string;

  /** @deprecated Stage 1 legacy compatibility only. */
  threadId?: string;
  /** @deprecated Stage 1 legacy compatibility only. */
  threadsBaseUrl?: string;
  /** @deprecated Stage 1 legacy compatibility only. */
  ensureThread?: (input?: { title?: string }) => Promise<string>;
  /** @deprecated Stage 1 legacy compatibility only. */
  onThreadPersisted?: (threadId: string) => void;
};
