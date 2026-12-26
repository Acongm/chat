type ChatRetryNoticeProps = {
  message: string;
  onRetry: () => void;
  className?: string;
};

/**
 * __CUSTOM__TAG__
 * @purpose 统一会话侧栏和文档助手的错误朗读及重试按钮。
 * @reason 各入口负责错误文案、恢复动作和原有样式，展示层无需引入认证或对话运行时。
 */
export const ChatRetryNotice = ({ message, onRetry, className }: ChatRetryNoticeProps) => (
  <div className={className} role="alert">
    <p>{message}</p>
    <button type="button" onClick={onRetry}>重试</button>
  </div>
);
