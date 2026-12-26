# @acongm-peng/chat-ui

Portal 文档抽屉和 Chat 全屏工作台共用本包。宿主选择布局、提供当前身份和知识上下文，并管理路由。消息展示和输入交互基于 assistant-ui 的 LocalRuntime。

## 选择入口

| 入口 | 常用导出 |
| --- | --- |
| `@acongm-peng/chat-ui/ui` | `ChatWorkspace`、`ThreadSidebar`、`AssistantThread`、`ChatUiProvider` 和知识选择组件 |
| `@acongm-peng/chat-ui/react` | `DocsChatShell`、`ChatFullscreen`、`DocChatRuntimeProvider`、`useChatThreads` 和 `usePageBoundChat` |
| `@acongm-peng/chat-sdk` | `streamChatReply`、历史分页、会话创建、消息投影和业务类型 |
| `@acongm-peng/chat-sdk/summary` | 摘要读取、请求和格式化 |

从旧版本迁移时，将 `chat-ui/integration` 的会话 Hook 改从 `chat-ui/react` 导入。把身份读取和账号菜单放在消费应用。原 `agent-session-sdk` 的业务函数迁到 `chat-sdk`，底层 `agent-session-sdk` 提供 OpenAPI 生成的请求客户端与类型。

## 接入会话

```tsx
import { ChatUiProvider, ThreadSidebar } from '@acongm-peng/chat-ui/ui';
import {
  ChatFullscreen,
  DocsChatShell,
  useChatThreads,
  usePageBoundChat,
  type DocChatContext,
} from '@acongm-peng/chat-ui/react';
```

- 全屏工作台调用 `useChatThreads`，传入 `identityKey`、`accessToken`、`prepareAuth` 与初始 `initialThreadId`。用 `onChatCreated` 更新会话地址。由 `ChatUiProvider` 包裹 `ChatFullscreen`，侧栏可以单独渲染。
- 文档页调用 `usePageBoundChat`，传入 `userId`、`accessToken`、`prepareAuth`、`pagePath` 和按用户及页面隔离的 `pointerKey`。将返回的 `seedMessages`、历史加载状态及重试动作交给抽屉。恢复失败时禁用发送，避免重复创建会话。
- 两个 Hook 都返回 `binding`。将它与知识引用、`defaultScope` 及稳定的 `runtimeKey` 合并成 `DocChatContext`。首发创建会话时保留原来的运行时，切换用户或文档时重新隔离。按需传入 `defaultModel` 启用模型选择器。
- `prepareAuth` 由应用在首次发送时取得访客身份，返回 `{ userId, accessToken }` 或 `null`。服务端代理负责权限及请求来源，凭据仅留在对应应用内。

## 加载样式

在应用入口按顺序导入基础变量、assistant-ui 主题和聊天组件样式。Fumadocs 适配只在文档布局加载。

```css
@import '@acongm-peng/ui-theme/tokens.css';
@import '@acongm-peng/assistant-ui-theme/assistant-ui.css';
@import '@acongm-peng/chat-ui/styles.css';
/* 仅用于文档站 */
@import '@acongm-peng/chat-ui/fumadocs.css';
```
