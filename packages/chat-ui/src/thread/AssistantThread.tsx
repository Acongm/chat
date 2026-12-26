'use client';

import { lazy, Suspense, useState, type FormEvent } from 'react';
import {
  ActionBarPrimitive,
  AuiIf,
  useAuiState,
  ComposerPrimitive,
  MessagePartPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  type ReasoningMessagePartProps,
  type SourceMessagePartProps,
  useMessagePartText,
} from '@assistant-ui/react';
import {
  ArrowUp,
  Brain,
  Check,
  ChevronDown,
  Copy,
  Pencil,
  Plus,
  RefreshCw,
  Square,
} from 'lucide-react';
import { ContextChipBar } from '../knowledge/ContextChipBar';
import { useKnowledgeUi } from '../knowledge/KnowledgeUiContext';
import { normalizeComposerText } from '@acongm-peng/chat-sdk/composer';
import { ChatQuickTags } from './ChatQuickTags';

import { assistantErrorText } from './assistant-error';

const PlainAnswer = () => <MessagePartPrimitive.Text className="acongm-gpt-md" />;

const Markdown = lazy(() =>
  import('./AssistantMarkdown').catch((error: unknown) => {
    console.warn('[chat-ui] Could not load Markdown renderer', error);
    return { default: PlainAnswer };
  }),
);

const AssistantMarkdown = () => (
  <Suspense fallback={<PlainAnswer />}>
    <Markdown />
  </Suspense>
);

function UserText() {
  const part = useMessagePartText();
  return <>{normalizeComposerText(part.text)}</>;
}

const ReasoningPart = ({ text, status }: ReasoningMessagePartProps) => {
  const running = status.type === 'running';
  const [expanded, setExpanded] = useState<boolean>();
  const shown = expanded ?? running;
  if (!text.trim()) return null;

  return (
    <div className="acongm-gpt-reasoning">
      <button
        type="button"
        className="acongm-gpt-reasoning__trigger"
        aria-expanded={shown}
        onClick={() => setExpanded(!shown)}
      >
        <Brain size={14} aria-hidden />
        <span className={running ? 'acongm-gpt-shimmer' : undefined}>
          {running ? '思考中…' : '思考过程'}
        </span>
        <ChevronDown size={14} aria-hidden />
      </button>
      {shown && (
        <div className="acongm-gpt-reasoning__body" aria-busy={running}>
          <pre className="acongm-gpt-reasoning__text">{text}</pre>
        </div>
      )}
    </div>
  );
};

const SourcePart = ({ sourceType, url, title }: SourceMessagePartProps) => {
  if (sourceType !== 'url' || !/^https?:\/\//i.test(url)) return null;
  return (
    <a
      className="acongm-gpt-source"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {title?.trim() || url}
    </a>
  );
};

const PendingAnswer = () => (
  <AuiIf condition={(s) => s.message.status?.type === 'running' && !s.message.parts.length}>
    <span className="acongm-gpt-pending" role="status" aria-label="加载中…">
      <span aria-hidden />
      <span aria-hidden />
      <span aria-hidden />
    </span>
  </AuiIf>
);

function UserMessage() {
  return (
    <MessagePrimitive.Root className="acongm-gpt-msg is-user">
      <div className="acongm-gpt-msg__bubble">
        <MessagePrimitive.Parts components={{ Text: UserText }} />
      </div>
      <div className="acongm-gpt-actions-slot">
        <ActionBarPrimitive.Root autohide="never" className="acongm-gpt-actions is-user">
          <ActionBarPrimitive.Copy asChild>
            <button type="button" className="acongm-gpt-icon-btn" title="复制">
              <AuiIf condition={(s) => s.message.isCopied}>
                <Check size={14} aria-hidden />
              </AuiIf>
              <AuiIf condition={(s) => !s.message.isCopied}>
                <Copy size={14} aria-hidden />
              </AuiIf>
            </button>
          </ActionBarPrimitive.Copy>
          <ActionBarPrimitive.Edit asChild>
            <button type="button" className="acongm-gpt-icon-btn" title="编辑">
              <Pencil size={14} aria-hidden />
            </button>
          </ActionBarPrimitive.Edit>
        </ActionBarPrimitive.Root>
      </div>
    </MessagePrimitive.Root>
  );
}

function EditComposer() {
  return (
    <ComposerPrimitive.Root className="acongm-gpt-edit">
      <ComposerPrimitive.Input className="acongm-gpt-edit__input" />
      <div className="acongm-gpt-edit__actions">
        <ComposerPrimitive.Cancel className="acongm-gpt-edit__cancel">
          取消
        </ComposerPrimitive.Cancel>
        <ComposerPrimitive.Send className="acongm-gpt-edit__send">发送</ComposerPrimitive.Send>
      </div>
    </ComposerPrimitive.Root>
  );
}

function AssistantErrorBanner() {
  const text = useAuiState((state) => assistantErrorText(state.message.status));
  if (!text) return null;
  return (
    <p className="acongm-gpt-msg__error" role="alert">
      {text}
    </p>
  );
}

function AssistantMessage() {
  const model = useAuiState((state) => state.message.metadata.custom?.model);
  return (
    <MessagePrimitive.Root
      className="acongm-gpt-msg is-assistant"
      data-model={typeof model === 'string' ? model : undefined}
    >
      <div className="acongm-gpt-msg__body">
        <MessagePrimitive.Parts
          components={{
            Text: AssistantMarkdown,
            Reasoning: ReasoningPart,
            Source: SourcePart,
            Empty: PendingAnswer,
          }}
        />
        <AssistantErrorBanner />
      </div>
      <div className="acongm-gpt-actions-slot">
        <ActionBarPrimitive.Root autohide="never" className="acongm-gpt-actions is-assistant">
          <ActionBarPrimitive.Copy asChild>
            <button type="button" className="acongm-gpt-icon-btn" title="复制">
              <AuiIf condition={(s) => s.message.isCopied}>
                <Check size={14} aria-hidden />
              </AuiIf>
              <AuiIf condition={(s) => !s.message.isCopied}>
                <Copy size={14} aria-hidden />
              </AuiIf>
            </button>
          </ActionBarPrimitive.Copy>
          <ActionBarPrimitive.Reload asChild>
            <button type="button" className="acongm-gpt-icon-btn" title="重新生成">
              <RefreshCw size={14} aria-hidden />
            </button>
          </ActionBarPrimitive.Reload>
        </ActionBarPrimitive.Root>
      </div>
    </MessagePrimitive.Root>
  );
}

function Composer({
  placeholder,
  disabled = false,
}: {
  placeholder: string;
  disabled?: boolean;
}) {
  const { chips, removeChip, openAttachPicker, setMentionQuery, closeMention, mention } =
    useKnowledgeUi();

  const onInputChange = (event: FormEvent<HTMLTextAreaElement>) => {
    const value = event.currentTarget.value;
    const match = /(^|\s)@([^\s@]*)$/.exec(value);
    if (match) {
      setMentionQuery(match[2] ?? '');
    } else if (mention.open) {
      closeMention();
    }
  };

  return (
    <ComposerPrimitive.Root
      className="acongm-gpt-composer"
      data-disabled={disabled ? 'true' : undefined}
    >
      {chips.length > 0 ? (
        <div className="acongm-gpt-composer__chips">
          <ContextChipBar chips={chips} onRemove={removeChip} />
        </div>
      ) : null}
      <ChatQuickTags disabled={disabled} />
      <div className="acongm-gpt-composer__row">
        <button
          type="button"
          className="acongm-gpt-composer__plus"
          onClick={openAttachPicker}
          title="添加知识 / 附件"
          aria-label="添加知识"
        >
          <Plus size={18} strokeWidth={2} aria-hidden />
        </button>
        <ComposerPrimitive.Input
          autoFocus
          rows={1}
          placeholder={placeholder}
          className="acongm-gpt-composer__input"
          disabled={disabled}
          onChange={onInputChange}
        />
        <div className="acongm-gpt-composer__primary">
          <AuiIf condition={(s) => s.thread.isRunning}>
            <ComposerPrimitive.Cancel
              className="acongm-gpt-composer__send"
              title="停止"
              disabled={disabled}
            >
              <Square size={12} fill="currentColor" aria-hidden />
            </ComposerPrimitive.Cancel>
          </AuiIf>
          <AuiIf condition={(s) => !s.thread.isRunning}>
            <ComposerPrimitive.Send
              className="acongm-gpt-composer__send"
              title="发送"
              disabled={disabled}
            >
              <ArrowUp size={16} strokeWidth={2.25} aria-hidden />
            </ComposerPrimitive.Send>
          </AuiIf>
        </div>
      </div>
    </ComposerPrimitive.Root>
  );
}

function EmptyState({
  title,
  placeholder,
  disabled = false,
}: {
  title: string;
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <div className="acongm-gpt-empty">
      <h1 className="acongm-gpt-empty__title">{title}</h1>
      <div className="acongm-gpt-empty__composer">
        <Composer placeholder={placeholder} disabled={disabled} />
      </div>
    </div>
  );
}

function ThreadScrollToBottom() {
  return (
    <ThreadPrimitive.ScrollToBottom className="acongm-gpt-scroll-bottom" aria-label="滚动到底部">
      <ChevronDown size={18} aria-hidden />
    </ThreadPrimitive.ScrollToBottom>
  );
}

function HistoryLoadIndicator({ loading }: { loading: boolean }) {
  if (!loading) return null;
  return (
    <div className="acongm-gpt-history-load" aria-busy="true">
      正在加载更早的消息…
    </div>
  );
}

function ConversationFooter({
  placeholder,
  composerDisabled,
  disclaimer,
}: {
  placeholder: string;
  composerDisabled: boolean;
  disclaimer: string;
}) {
  return (
    <div className="acongm-gpt-thread__footer">
      <ThreadScrollToBottom />
      <Composer placeholder={placeholder} disabled={composerDisabled} />
      <p className="acongm-gpt-disclaimer acongm-gpt-disclaimer--thread">{disclaimer}</p>
    </div>
  );
}

function LazyHistoryViewport({
  hasOlderMessages,
  loadingOlder,
  onLoadOlderMessages,
  placeholder,
  composerDisabled,
  disclaimer,
}: {
  hasOlderMessages: boolean;
  loadingOlder: boolean;
  onLoadOlderMessages?: () => void;
  placeholder: string;
  composerDisabled: boolean;
  disclaimer: string;
}) {
  return (
    <>
      <ThreadPrimitive.Viewport
        className="acongm-gpt-thread__viewport"
        onScroll={(event) => {
          const viewport = event.currentTarget;
          if (hasOlderMessages && !loadingOlder && viewport.scrollTop < 120) {
            onLoadOlderMessages?.();
          }
        }}
      >
        <HistoryLoadIndicator loading={loadingOlder} />
        <ThreadPrimitive.Messages
          components={{
            UserMessage,
            EditComposer,
            AssistantMessage,
          }}
        />
      </ThreadPrimitive.Viewport>
      <ConversationFooter
        placeholder={placeholder}
        composerDisabled={composerDisabled}
        disclaimer={disclaimer}
      />
    </>
  );
}

export type AssistantThreadProps = {
  emptyTitle?: string;
  placeholder?: string;
  disclaimer?: string;
  composerDisabled?: boolean;
  hasOlderMessages?: boolean;
  loadingOlder?: boolean;
  onLoadOlderMessages?: () => void;
};

export function AssistantThread({
  emptyTitle = '我们从哪开始？',
  placeholder = '有什么可以帮忙的？输入 @ 引用知识…',
  disclaimer = '回答可能不准确，请核对重要信息。',
  composerDisabled = false,
  hasOlderMessages = false,
  loadingOlder = false,
  onLoadOlderMessages,
}: AssistantThreadProps) {
  return (
    <ThreadPrimitive.Root className="acongm-gpt-thread">
      <AuiIf condition={(s) => s.thread.isEmpty}>
        <EmptyState title={emptyTitle} placeholder={placeholder} disabled={composerDisabled} />
      </AuiIf>

      <AuiIf condition={(s) => !s.thread.isEmpty}>
        <LazyHistoryViewport
          hasOlderMessages={hasOlderMessages}
          loadingOlder={loadingOlder}
          onLoadOlderMessages={onLoadOlderMessages}
          placeholder={placeholder}
          composerDisabled={composerDisabled}
          disclaimer={disclaimer}
        />
      </AuiIf>
    </ThreadPrimitive.Root>
  );
}
