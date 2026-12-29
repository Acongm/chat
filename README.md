# Acongm Chat

独立对话站运行在 [chat.acongm.com](https://chat.acongm.com)。Portal 的文档抽屉和 Chat 全屏工作台共用 React 组件、会话协议和消息投影。两个应用分别持有身份、路由、历史缓存和同源代理。

## 本地开发

使用 Node 22 和 pnpm 10.33.3。在仓库根目录安装依赖，按 `apps/web/.env.example` 配置本地环境。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

- [工作台](http://localhost:3200/) 首次发送时才申请访客身份和创建会话。地址更新为 `/t/<chatId>`，保留正在输出的消息。
- [模块](http://localhost:3200/?module=react) 和 [文章](http://localhost:3200/?module=react&slug=react16) 通过查询参数提供知识上下文。旧链接 `/c/<moduleKey>/<slug>` 经 Next 代理重定向。显式快捷指令可覆盖本轮的默认文章或模块范围。
- `chat.config.yaml` 配置模块隔离和可见范围。后端负责会话权限校验。

## 独立站与联邦入口

[独立站入口](apps/web/components/chat-workspace-page.tsx) 由 Next 提供页面、顶栏和路由。[联邦入口](apps/web/mf/Module.tsx) 以同一份工作区、SDK 和 React 19 运行。每个挂载点独占 ShadowRoot，弹层、清空事件与知识快捷键只作用于自己的容器。首次建立会话通过 `bridge.open(path, true)` 更新地址。宿主切换时只变更 `active`，保留草稿、流式回复和历史。显式切换会话或前进后退到另一条记录才按新路由恢复数据。

`pnpm build` 与 `pnpm dev` 启动前都会构建远端，修改联邦入口后可单独运行 `pnpm --filter web build:remote`。同一次部署发布 [mf-manifest.json](https://chat.acongm.com/mf/mf-manifest.json) 与 Next 站点。容器 `chat` 暴露 `./Module` 的 `mount` 和 `unmount`，不共享宿主 React。跨域读取仅开放静态资源 `/mf/*`。宿主通过同源 `/api/chat/chats` 及 `/api/chat/user/*` 代理到 Chat 的 `/api/chats` 和 `/api/user/*`，保留请求身份和流式响应。auth-client 继续读取同源 `/api/auth/session` 和 `/api/auth/public-config`。

文档侧可给 `DocsChatShell` 传 `portalContainer` 及 `active`，并将自定义事件发送至该容器。摘要客户端 `requestDocumentSummary(path, signal, url)` 可指定同源摘要代理地址。

## 接入边界

| 入口 | 用途 |
| --- | --- |
| `@acongm-peng/agent-session-sdk` | 从 OpenAPI 快照生成的操作、类型和 HTTP 客户端。保留原始响应供流式处理。 |
| `@acongm-peng/chat-sdk` | 创建和读取会话、翻页、发送、取消、分支恢复、思考与来源投影。业务类型从此入口导入。 |
| `@acongm-peng/chat-sdk/summary` | 摘要快照读取、按文档路径请求 Portal 摘要及格式化。生成与缓存策略归 Portal 服务端。 |
| `@acongm-peng/chat-sdk/composer` | 纯文本归一化和快捷标签解析。 |
| `@acongm-peng/chat-ui/ui` | 布局、消息、输入框和知识选择等展示组件。 |
| `@acongm-peng/chat-ui/react` | `useChatThreads`、`usePageBoundChat`、`ChatFullscreen`、`DocsChatShell` 和 assistant-ui LocalRuntime 适配。 |
| `@acongm-peng/kb-types` | 保留现有类型消费入口。V2 请求和流事件复用生成的协议类型。 |
| `@acongm-peng/kb-catalog` | 知识引用、目录检索和链接解析。 |

旧版 `agent-session-sdk` 的会话请求及摘要入口迁入 `chat-sdk`。使用 `chat-ui/react` 接替 `chat-ui/integration`。应用通过 `useSession` 取得身份并传入 `prepareAuth`。两个 Hook 均返回 `binding`，将其展开到会话上下文即可保留创建时的真实 token、会话 ID 与落库回调。切换用户、页面或会话时要按各自标识隔离状态。

Chat 参考 [chat-workspace-app.tsx](apps/web/components/chat-workspace-app.tsx)。Portal 按用户和文档路径记录会话指针，消息始终从服务端恢复。有持久会话时优先恢复消息，历史失败由用户重试。无会话时才按需加载摘要。

宿主按顺序导入主题和聊天样式，文档站最后追加 Fumadocs 适配层。

```css
@import '@acongm-peng/ui-theme/tokens.css';
@import '@acongm-peng/base-ui/style.css';
@import '@acongm-peng/assistant-ui-theme/assistant-ui.css';
@import '@acongm-peng/chat-ui/styles.css';
/* 仅用于文档站 */
@import '@acongm-peng/chat-ui/fumadocs.css';
```

## 验证与交付

```sh
pnpm ui:drift
pnpm test:sdk
pnpm types:check
pnpm exec playwright install chromium
pnpm exec playwright test e2e/quality-gate-smoke.spec.ts e2e/remote.spec.ts
pnpm build
```

`test:sdk` 从仓内快照检查生成结果并运行协议、会话和输入框测试。浏览器 smoke 使用模拟响应。真实 Next、Nest 和 Supabase 联调沿用 [browser-smoke](.github/workflows/browser-smoke.yml) 的隔离环境与 `e2e/stack.spec.ts`。

更新服务端契约时，从仓库根目录导入对应版本的 OpenAPI 快照，再运行测试。Portal 按相同版本安装打包产物，且须同步更新直接依赖、间接依赖覆盖和锁文件。

```sh
pnpm --filter @acongm-peng/agent-session-sdk api:generate --schema /path/to/contracts/openapi.json
pnpm test:sdk
for package in agent-session-sdk kb-types kb-catalog chat-sdk chat-ui; do
  pnpm --filter "@acongm-peng/$package" pack --pack-destination "$PWD/dist"
done
```

Vercel 可按 [apps/web/vercel.json](apps/web/vercel.json) 以 `apps/web` 为根目录部署。旧的仓库根目录部署配置使用 [vercel.json](vercel.json)。
