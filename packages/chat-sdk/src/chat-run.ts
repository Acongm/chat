import type {
  ChatModelId, ChatSource, ChatUiMessage, ChatV1Context, ChatV1StreamEvent, ChatV2StreamEvent,
} from '@acongm-peng/kb-types';
import { modelHistory, resolveCallSource } from './chat-client';
import { deriveTagOptions } from './chat-tags';
import { normalizeChatSources } from './chat-sources';
import { streamChatV1 } from './chat-stream';
import { streamChatMessageV2 } from './chats';
import { createThinkSplitState, flushThinkSplit, splitThinkDelta } from './think-text';

export type ChatRunContext = {
  /** summaries / API 使用的文档路径键，如 /react/react16.md */
  pagePath: string;
  /** 未选择文章或模块快捷指令时，沿用当前知识引用的范围。 */
  defaultScope?: ChatV1Context['scope'];
  moduleKey?: string;
  title?: string;
  tags?: string[];
  /** 当前页正文（调用方可从 DOM 提取后传入） */
  content?: string;
  /** 覆盖短对话 ChatV1 流式 URL */
  streamUrl?: string;
  /** 未选择模型时使用的思考开关。 */
  enableThinking?: boolean;
  /** 1–8192，透传模型请求 */
  maxTokens?: number;
  /** portal 文档助手默认 short；chat 站持久化对话用 long */
  historyMode?: 'short' | 'long';
  /** x-call-source 前缀，如 portal / chat-site */
  callSourcePrefix?: string;

  /** Chat v2 durable chat id；有则走 `/api/chats/:id/messages/stream`。 */
  chatId?: string;
  /** Chat v2 BFF / 上游根路径，默认 `/api/chats`。 */
  chatsBaseUrl?: string;
  /** Supabase access token，包括 anonymous Supabase session。 */
  accessToken?: string | null;
  /**
   * 无 chatId 时首次发消息前创建 durable chat，返回新 chat id。
   * 首条用户消息可作为侧栏标题。
   */
  ensureChat?: (input?: { title?: string; signal?: AbortSignal }) => Promise<string | { chatId: string; accessToken: string }>;
  /** durable assistant message 落库后回调（刷新侧栏标题等）。 */
  onChatPersisted?: (chatId: string) => void;
};

type ChatRun = {
  signal: AbortSignal;
  question: string;
  model?: ChatModelId;
  clientMessageId: string;
  assistantMessageId?: string;
  parentMessageId?: string;
  /** 仅 v1 需要客户端组装历史。 */
  history: () => ChatUiMessage[];
};

type ChatReply = Pick<ChatUiMessage, 'content' | 'thinking' | 'sources' | 'model'>;

function requestContext(ctx: ChatRunContext, scope: ChatV1Context['scope']): ChatV1Context {
  const content = ctx.content?.trim();
  return {
    scope,
    pagePath: ctx.pagePath || '/',
    moduleKey: ctx.moduleKey?.trim() || '_general',
    title: ctx.title?.trim() || '通用对话',
    tags: ctx.tags ?? [],
    ...(content ? { content } : {}),
  };
}

async function* projectReply(
  events: AsyncIterable<ChatV1StreamEvent | ChatV2StreamEvent>,
  signal: AbortSignal,
  chatId: string | undefined,
  onChatPersisted: ChatRunContext['onChatPersisted'],
): AsyncGenerator<ChatReply> {
  let thinking = '';
  let content = '';
  let sources: ChatSource[] = [];
  let model: string | undefined;
  const snapshot = (): ChatReply => ({ content, thinking, sources, ...(model ? { model } : {}) });
  const splitState = createThinkSplitState();

  for await (const event of events) {
    signal.throwIfAborted();
    switch (event.type) {
      case 'meta':
        if (typeof event.model === 'string' && event.model.trim()) model = event.model;
        break;
      case 'error': {
        const error = new Error(typeof event.message === 'string' && event.message ? event.message : '回答失败');
        if ('code' in event && typeof event.code === 'string' && event.code) error.name = event.code;
        throw error;
      }
      case 'done': {
        if ('status' in event && event.status !== undefined && event.status !== 'complete') {
          throw new Error('回答失败');
        }
        const tail = flushThinkSplit(splitState);
        if (tail.thinking || tail.text) {
          thinking += tail.thinking;
          content += tail.text;
          yield snapshot();
        }
        if (!content.trim()) throw new Error('模型没有返回内容，请重试。');
        return;
      }
      case 'sources':
        // 服务端按整组替换来源，再将最后一组存入当前回答的 parts。
        sources = normalizeChatSources(event.sources);
        if (content) yield snapshot();
        break;
      case 'thinking':
        if (typeof event.content !== 'string' || !event.content) break;
        thinking += event.content;
        yield snapshot();
        break;
      case 'delta': {
        if (typeof event.content !== 'string' || !event.content) break;
        // v2 已拆分思考事件，不能再次从正文提取标签。
        if (chatId) content += event.content;
        else {
          const split = splitThinkDelta(event.content, splitState);
          thinking += split.thinking;
          content += split.text;
        }
        yield snapshot();
        break;
      }
      case 'persisted':
        if (chatId && 'chatId' in event && event.chatId === chatId) onChatPersisted?.(chatId);
        break;
    }
  }
  signal.throwIfAborted();
  throw new Error('回答失败');
}

/** 一次发送对应一次投影。已指定持久会话的请求不能静默退回短对话。 */
export async function* streamChatReply(
  ctx: ChatRunContext,
  run: ChatRun,
): AsyncGenerator<ChatReply> {
  const { signal, model } = run;
  signal.throwIfAborted();
  const { scope, enableWebSearch, promptForApi } = deriveTagOptions(run.question, ctx.defaultScope);
  const question = promptForApi || run.question;
  const request = {
    context: requestContext(ctx, scope),
    enableWebSearch,
    maxTokens: ctx.maxTokens,
    ...(model ? { model } : { enableThinking: ctx.enableThinking }),
  };

  let chatId = ctx.chatId?.trim();
  let token = ctx.accessToken;
  if (!chatId && ctx.ensureChat) {
    const session = await ctx.ensureChat({ title: question.replace(/\s+/g, ' ').trim().slice(0, 80), signal });
    signal.throwIfAborted();
    chatId = (typeof session === 'string' ? session : session.chatId)?.trim();
    if (!chatId) throw new Error('回答失败');
    if (typeof session !== 'string') token = session.accessToken;
  }

  const events = chatId
    ? await streamChatMessageV2(
        chatId,
        {
          content: question,
          clientMessageId: run.clientMessageId,
          parentMessageId: run.parentMessageId,
          assistantMessageId: run.assistantMessageId,
          runId: crypto.randomUUID(),
          ...request,
        },
        { signal, accessToken: token ?? undefined, baseUrl: ctx.chatsBaseUrl },
      )
    : await streamChatV1(
        {
          messages: modelHistory(run.history()),
          ...request,
          ...(!model && { enableThinking: ctx.enableThinking ?? false }),
          historyMode: ctx.historyMode ?? 'short',
        },
        {
          signal,
          callSource: resolveCallSource(scope, enableWebSearch, ctx.callSourcePrefix),
          url: ctx.streamUrl,
        },
      );
  yield* projectReply(events, signal, chatId, ctx.onChatPersisted);
}
