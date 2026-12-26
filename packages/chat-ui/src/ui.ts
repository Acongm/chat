/** 只依赖展示组件与本地交互。会话适配和身份逻辑由宿主单独挂载。 */
export { ChatTrigger, type ChatTriggerProps } from './ChatTrigger';
export {
  ChatUiProvider,
  useChatUi,
  type ChatUiProviderProps,
  type ChatLayoutMode,
} from './ChatUiProvider';
export { ChatWorkspace, type ChatWorkspaceProps } from './workspace/ChatWorkspace';
export { ThreadSidebar, type ThreadSidebarProps } from './workspace/ThreadSidebar';
export { ContextChipBar, type ContextChipBarProps } from './knowledge/ContextChipBar';
export {
  KnowledgeMentionMenu,
  type KnowledgeMentionMenuProps,
} from './knowledge/KnowledgeMentionMenu';
export {
  KnowledgeUiProvider,
  useKnowledgeUi,
  type KnowledgePickerSource,
  type KnowledgeUiContextValue,
  type KnowledgeUiProviderProps,
  type MentionState,
} from './knowledge/KnowledgeUiContext';
export { AssistantThread, type AssistantThreadProps } from './thread/AssistantThread';
export { ChatEmptyState, type ChatEmptyStateProps } from './workspace/ChatEmptyState';
export { resolveWorkspaceSlots, type ChatLayoutPreset, type PanelSlotMode } from './workspace/presets';
export { useChatBreakpoints, type ChatBreakpoint } from './workspace/useChatBreakpoints';
export { WorkspacePanelSheet, type WorkspacePanelSheetProps } from './workspace/WorkspacePanelSheet';
