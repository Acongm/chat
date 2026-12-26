import { createRoot } from 'react-dom/client';
import { legacyChatPathToQuery, type DocModulesRegistry } from '@acongm-peng/kb-catalog';
import { publicPath, type RemoteProps } from '@acongm-peng/platform-header/remote';
import { resolveTheme } from '@acongm-peng/platform-header/theme';
import catalog from '../config/doc-modules.json';
import { ChatWorkspaceContent, type ChatWorkspaceAppProps } from '../components/chat-workspace-app';

declare const __CHAT_CSS__: string;
declare const __CHAT_CONFIG__: Pick<ChatWorkspaceAppProps, 'chat' | 'isolation' | 'summariesUrl'>;

const instances = new WeakMap<HTMLElement, () => void>();

// 嵌入时不经过 Next 的 /c/* 重定向，沿用同一个知识路径转换规则。
const routeFor = (path: string) => {
  const url = new URL(path, location.origin);
  if (!url.pathname.startsWith('/c/')) return url;
  const target = new URL(legacyChatPathToQuery(url.pathname), location.origin);
  url.searchParams.forEach((value, key) => {
    if (!target.searchParams.has(key)) target.searchParams.set(key, value);
  });
  return target;
};

/** Shell 只拥有外层路由。每次挂载独占工作区、鉴权订阅、浮层与样式。 */
export const mount = (element: HTMLElement, { bridge }: RemoteProps) => {
  if (instances.has(element)) return;
  const host = document.createElement('div');
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = __CHAT_CSS__;
  const surface = document.createElement('div');
  surface.className = 'chat-surface';
  shadow.append(style, surface);
  element.append(host);
  const root = createRoot(surface);
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const clearHeader = bridge.setHeader({});

  let initial = routeFor(bridge.getSnapshot().localPath);
  let current = initial;
  let revision = 0;
  const navigate = (path: string, replace = false) => {
    const url = routeFor(path);
    const target = publicPath('chat', url);
    if (!target || (!replace && !bridge.getSnapshot().active)) return;
    // 首次建会话与知识项修改只提交 URL。重新加载消息会中断当前 SSE、清空草稿。
    if (replace || url.pathname === current.pathname) current = routeFor(target);
    bridge.open(target, replace);
  };

  const render = () => {
    const { localPath, active, theme } = bridge.getSnapshot();
    const url = routeFor(localPath);
    if (url.href !== current.href) {
      // 显式选会话、前进后退、外部深链都从新地址恢复工作区。
      current = initial = url;
      revision += 1;
    }
    surface.dataset.theme = resolveTheme(theme);
    root.render(
      <ChatWorkspaceContent
        key={revision}
        {...__CHAT_CONFIG__}
        registry={catalog as DocModulesRegistry}
        emptyTitle="我们从哪开始？"
        initialThreadId={initial.pathname.match(/^\/t\/([\w-]+)/)?.[1]}
        searchParams={initial.searchParams}
        navigate={navigate}
        apiBase={bridge.apiBase}
        portalContainer={surface}
        active={active}
      />,
    );
  };
  const unsubscribe = bridge.subscribe(render);
  system.addEventListener('change', render);
  instances.set(element, () => {
    unsubscribe();
    clearHeader();
    system.removeEventListener('change', render);
    queueMicrotask(() => root.unmount());
    host.remove();
  });
  render();
};

export const unmount = (element: HTMLElement) => {
  instances.get(element)?.();
  instances.delete(element);
};
