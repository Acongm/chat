// Generated from contracts/openapi.json. Run api:generate to refresh.
import type { operations } from './types';

export const apiOperations = {
  "ChatAdminController_listConversations": {"method":"GET","path":"/api/admin/chat/conversations","group":"admin-chat","groupLabel":"管理 · 对话","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatAdminController_getConversation": {"method":"GET","path":"/api/admin/chat/conversations/{chatId}","group":"admin-chat","groupLabel":"管理 · 对话","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatAdminController_listChatLogs": {"method":"GET","path":"/api/admin/chat/logs","group":"admin-chat","groupLabel":"管理 · 对话","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "KbAdminController_listAnalysis": {"method":"GET","path":"/api/admin/kb/analysis","group":"admin-kb","groupLabel":"管理 · 知识库","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "KbAdminController_listChunks": {"method":"GET","path":"/api/admin/kb/chunks","group":"admin-kb","groupLabel":"管理 · 知识库","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "KbAdminController_listFailures": {"method":"GET","path":"/api/admin/kb/failures","group":"admin-kb","groupLabel":"管理 · 知识库","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "KbAdminController_listJobs": {"method":"GET","path":"/api/admin/kb/jobs","group":"admin-kb","groupLabel":"管理 · 知识库","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "KbAdminController_getUsage": {"method":"GET","path":"/api/admin/kb/usage","group":"admin-kb","groupLabel":"管理 · 知识库","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "OverviewController_getOverview": {"method":"GET","path":"/api/admin/overview","group":"admin-overview","groupLabel":"管理 · 概览","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "PlatformConfigAdminController_getConfig": {"method":"GET","path":"/api/admin/platform-config","group":"admin-platform","groupLabel":"管理 · 平台配置","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "PlatformConfigAdminController_updateConfig": {"method":"PUT","path":"/api/admin/platform-config","group":"admin-platform","groupLabel":"管理 · 平台配置","guard":"AdminAccessGuard","roles":["admin"],"requestType":"application/json","status":200,"contentType":"application/json"},
  "RequestLogsController_listLogs": {"method":"GET","path":"/api/admin/request-logs","group":"admin-monitor","groupLabel":"管理 · 接口监控","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "RequestLogsController_getStats": {"method":"GET","path":"/api/admin/request-logs/stats","group":"admin-monitor","groupLabel":"管理 · 接口监控","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "RoutesController_listRoutes": {"method":"GET","path":"/api/admin/routes","group":"admin-debug","groupLabel":"管理 · 接口调试","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "AdminDataController_listTables": {"method":"GET","path":"/api/admin/tables","group":"admin-data","groupLabel":"管理 · 数据表","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "AdminDataController_listRows": {"method":"GET","path":"/api/admin/tables/{tableKey}","group":"admin-data","groupLabel":"管理 · 数据表","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "AdminDataController_getRow": {"method":"GET","path":"/api/admin/tables/{tableKey}/{id}","group":"admin-data","groupLabel":"管理 · 数据表","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "UsersAdminController_listPlatformUsers": {"method":"GET","path":"/api/admin/users","group":"admin-users","groupLabel":"管理 · 用户","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "UsersAdminController_listLocalUsers": {"method":"GET","path":"/api/admin/users/local","group":"admin-users","groupLabel":"管理 · 用户","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "UsersAdminController_purgeGhostUsers": {"method":"POST","path":"/api/admin/users/purge-ghosts","group":"admin-users","groupLabel":"管理 · 用户","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":201,"contentType":"application/json"},
  "AiController_chat": {"method":"POST","path":"/api/ai/chat","group":"ai","groupLabel":"AI","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ClientLabelsController_list": {"method":"GET","path":"/api/ai/chat/client-labels","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "ClientLabelsController_create": {"method":"POST","path":"/api/ai/chat/client-labels","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ClientLabelsController_delete": {"method":"DELETE","path":"/api/ai/chat/client-labels/{clientId}","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":204,"contentType":null},
  "ClientLabelsController_get": {"method":"GET","path":"/api/ai/chat/client-labels/{clientId}","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "ClientLabelsController_update": {"method":"PATCH","path":"/api/ai/chat/client-labels/{clientId}","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":"application/json","status":200,"contentType":"application/json"},
  "ChatLogsController_list": {"method":"GET","path":"/api/ai/chat/logs","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatLogsController_get": {"method":"GET","path":"/api/ai/chat/logs/{id}","group":"ai","groupLabel":"AI","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "AiController_createSummary": {"method":"POST","path":"/api/ai/summary","group":"ai","groupLabel":"AI","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "AiV1Controller_chat": {"method":"POST","path":"/api/ai/v1/chat","group":"ai","groupLabel":"AI","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "AiV1Controller_stream": {"method":"POST","path":"/api/ai/v1/chat/stream","group":"ai","groupLabel":"AI","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"text/event-stream"},
  "AuthController_login": {"method":"POST","path":"/api/auth/login","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "AuthController_me": {"method":"GET","path":"/api/auth/me","group":"auth","groupLabel":"认证","guard":"OptionalAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_mode": {"method":"GET","path":"/api/auth/mode","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "OAuthController_callback": {"method":"GET","path":"/api/auth/oauth/{provider}/callback","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":null,"status":302,"contentType":null},
  "OAuthController_exchange": {"method":"POST","path":"/api/auth/oauth/{provider}/exchange","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "OAuthController_start": {"method":"GET","path":"/api/auth/oauth/{provider}/start","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":null,"status":302,"contentType":null},
  "OAuthController_claim": {"method":"POST","path":"/api/auth/oauth/claim","group":"auth","groupLabel":"认证","guard":"RolesGuard","roles":["viewer"],"requestType":"application/json","status":201,"contentType":"application/json"},
  "OAuthController_providers": {"method":"GET","path":"/api/auth/oauth/providers","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_publicConfig": {"method":"GET","path":"/api/auth/public-config","group":"auth","groupLabel":"认证","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_adminCheck": {"method":"GET","path":"/api/auth/roles/admin-check","group":"auth","groupLabel":"认证","guard":"RolesGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_editorCheck": {"method":"GET","path":"/api/auth/roles/editor-check","group":"auth","groupLabel":"认证","guard":"RolesGuard","roles":["editor"],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_session": {"method":"GET","path":"/api/auth/session","group":"auth","groupLabel":"认证","guard":"OptionalAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "AuthController_userinfo": {"method":"GET","path":"/api/auth/userinfo","group":"auth","groupLabel":"认证","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatThreadsController_list": {"method":"GET","path":"/api/chat/threads","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatThreadsController_create": {"method":"POST","path":"/api/chat/threads","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ChatThreadsController_remove": {"method":"DELETE","path":"/api/chat/threads/{id}","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":null,"status":204,"contentType":null},
  "ChatThreadsController_get": {"method":"GET","path":"/api/chat/threads/{id}","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatThreadsController_appendMessage": {"method":"POST","path":"/api/chat/threads/{id}/messages","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ChatThreadsController_streamMessage": {"method":"POST","path":"/api/chat/threads/{id}/messages/stream","group":"chat","groupLabel":"对话","guard":"OptionalAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"text/event-stream"},
  "ChatController_list": {"method":"GET","path":"/api/chats","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatController_create": {"method":"POST","path":"/api/chats","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ChatController_remove": {"method":"DELETE","path":"/api/chats/{id}","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":204,"contentType":null},
  "ChatController_get": {"method":"GET","path":"/api/chats/{id}","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatController_update": {"method":"PATCH","path":"/api/chats/{id}","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "ChatController_messages": {"method":"GET","path":"/api/chats/{id}/messages","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "ChatController_streamMessage": {"method":"POST","path":"/api/chats/{id}/messages/stream","group":"chat","groupLabel":"对话","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"text/event-stream"},
  "CommentsController_list": {"method":"GET","path":"/api/comments","group":"comments","groupLabel":"评论","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "CommentsController_create": {"method":"POST","path":"/api/comments","group":"comments","groupLabel":"评论","guard":"public","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "CommentsController_delete": {"method":"DELETE","path":"/api/comments/{id}","group":"comments","groupLabel":"评论","guard":"public","roles":[],"requestType":null,"status":204,"contentType":null},
  "CommentsController_get": {"method":"GET","path":"/api/comments/{id}","group":"comments","groupLabel":"评论","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "CommentsController_update": {"method":"PATCH","path":"/api/comments/{id}","group":"comments","groupLabel":"评论","guard":"public","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "SiteConfigController_getSiteConfig": {"method":"GET","path":"/api/config/site","group":"config","groupLabel":"站点配置","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "HealthController_getHealth": {"method":"GET","path":"/api/health","group":"health","groupLabel":"健康检查","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "OpenAiCompatibleController_createChatCompletion": {"method":"POST","path":"/api/openai/v1/chat/completions","group":"other","groupLabel":"其他","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "ProxyController_forward": {"method":"POST","path":"/api/proxy/{provider}","group":"proxy","groupLabel":"代理","guard":"public","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "UploadController_upload": {"method":"POST","path":"/api/upload","group":"upload","groupLabel":"上传","guard":"public","roles":[],"requestType":"multipart/form-data","status":201,"contentType":"application/json"},
  "UploadController_get": {"method":"GET","path":"/api/upload/{key}","group":"upload","groupLabel":"上传","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"*/*"},
  "UserController_getUserInfo": {"method":"GET","path":"/api/user/info","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "UserController_me": {"method":"GET","path":"/api/user/me","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "UserController_getProfile": {"method":"GET","path":"/api/user/profile","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "UserController_updateProfile": {"method":"PATCH","path":"/api/user/profile","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "UserController_getSettings": {"method":"GET","path":"/api/user/settings","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "UserController_updateSettings": {"method":"PATCH","path":"/api/user/settings","group":"user","groupLabel":"用户中心","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "OpenAiCompatibleController_createChatCompletion_v1": {"method":"POST","path":"/v1/chat/completions","group":"openapi","groupLabel":"OpenAPI","guard":"AiCallerGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
} as const satisfies Record<keyof operations, {
  method: string;
  path: string;
  group: string;
  groupLabel: string;
  guard: string;
  roles: readonly string[];
  requestType: string | null;
  status: number;
  contentType: string | null;
}>;

export type ApiOperationId = keyof operations;
type ApiOperation = (typeof apiOperations)[ApiOperationId];
type Options = Pick<RequestInit, 'headers' | 'credentials' | 'signal'>;
type ApiInputs = {
  ChatAdminController_listConversations: Options & { query?: operations["ChatAdminController_listConversations"]['parameters']['query'] };
  ChatAdminController_getConversation: Options & { path: operations["ChatAdminController_getConversation"]['parameters']['path'] };
  ChatAdminController_listChatLogs: Options & { query?: operations["ChatAdminController_listChatLogs"]['parameters']['query'] };
  KbAdminController_listAnalysis: Options & { query?: operations["KbAdminController_listAnalysis"]['parameters']['query'] };
  KbAdminController_listChunks: Options & { query?: operations["KbAdminController_listChunks"]['parameters']['query'] };
  KbAdminController_listFailures: Options & { query?: operations["KbAdminController_listFailures"]['parameters']['query'] };
  KbAdminController_listJobs: Options & { query?: operations["KbAdminController_listJobs"]['parameters']['query'] };
  KbAdminController_getUsage: Options & { query?: operations["KbAdminController_getUsage"]['parameters']['query'] };
  OverviewController_getOverview: Options;
  PlatformConfigAdminController_getConfig: Options;
  PlatformConfigAdminController_updateConfig: Options & { body: operations["PlatformConfigAdminController_updateConfig"]['requestBody']['content']['application/json'] };
  RequestLogsController_listLogs: Options & { query?: operations["RequestLogsController_listLogs"]['parameters']['query'] };
  RequestLogsController_getStats: Options & { query?: operations["RequestLogsController_getStats"]['parameters']['query'] };
  RoutesController_listRoutes: Options;
  AdminDataController_listTables: Options;
  AdminDataController_listRows: Options & { path: operations["AdminDataController_listRows"]['parameters']['path']; query?: operations["AdminDataController_listRows"]['parameters']['query'] };
  AdminDataController_getRow: Options & { path: operations["AdminDataController_getRow"]['parameters']['path'] };
  UsersAdminController_listPlatformUsers: Options & { query?: operations["UsersAdminController_listPlatformUsers"]['parameters']['query'] };
  UsersAdminController_listLocalUsers: Options & { query?: operations["UsersAdminController_listLocalUsers"]['parameters']['query'] };
  UsersAdminController_purgeGhostUsers: Options & { query?: operations["UsersAdminController_purgeGhostUsers"]['parameters']['query'] };
  AiController_chat: Options & { body: operations["AiController_chat"]['requestBody']['content']['application/json'] };
  ClientLabelsController_list: Options;
  ClientLabelsController_create: Options & { body: operations["ClientLabelsController_create"]['requestBody']['content']['application/json'] };
  ClientLabelsController_delete: Options & { path: operations["ClientLabelsController_delete"]['parameters']['path'] };
  ClientLabelsController_get: Options & { path: operations["ClientLabelsController_get"]['parameters']['path'] };
  ClientLabelsController_update: Options & { path: operations["ClientLabelsController_update"]['parameters']['path']; body: operations["ClientLabelsController_update"]['requestBody']['content']['application/json'] };
  ChatLogsController_list: Options & { query?: operations["ChatLogsController_list"]['parameters']['query'] };
  ChatLogsController_get: Options & { path: operations["ChatLogsController_get"]['parameters']['path'] };
  AiController_createSummary: Options & { body: operations["AiController_createSummary"]['requestBody']['content']['application/json'] };
  AiV1Controller_chat: Options & { body: operations["AiV1Controller_chat"]['requestBody']['content']['application/json'] };
  AiV1Controller_stream: Options & { body: operations["AiV1Controller_stream"]['requestBody']['content']['application/json'] };
  AuthController_login: Options & { body: operations["AuthController_login"]['requestBody']['content']['application/json'] };
  AuthController_me: Options;
  AuthController_mode: Options;
  OAuthController_callback: Options & { path: operations["OAuthController_callback"]['parameters']['path']; query: operations["OAuthController_callback"]['parameters']['query'] };
  OAuthController_exchange: Options & { path: operations["OAuthController_exchange"]['parameters']['path']; body: operations["OAuthController_exchange"]['requestBody']['content']['application/json'] };
  OAuthController_start: Options & { path: operations["OAuthController_start"]['parameters']['path']; query?: operations["OAuthController_start"]['parameters']['query'] };
  OAuthController_claim: Options & { body: operations["OAuthController_claim"]['requestBody']['content']['application/json'] };
  OAuthController_providers: Options;
  AuthController_publicConfig: Options;
  AuthController_adminCheck: Options;
  AuthController_editorCheck: Options;
  AuthController_session: Options;
  AuthController_userinfo: Options;
  ChatThreadsController_list: Options;
  ChatThreadsController_create: Options & { body: operations["ChatThreadsController_create"]['requestBody']['content']['application/json'] };
  ChatThreadsController_remove: Options & { path: operations["ChatThreadsController_remove"]['parameters']['path'] };
  ChatThreadsController_get: Options & { path: operations["ChatThreadsController_get"]['parameters']['path'] };
  ChatThreadsController_appendMessage: Options & { path: operations["ChatThreadsController_appendMessage"]['parameters']['path']; body: operations["ChatThreadsController_appendMessage"]['requestBody']['content']['application/json'] };
  ChatThreadsController_streamMessage: Options & { path: operations["ChatThreadsController_streamMessage"]['parameters']['path']; body: operations["ChatThreadsController_streamMessage"]['requestBody']['content']['application/json'] };
  ChatController_list: Options & { query?: operations["ChatController_list"]['parameters']['query'] };
  ChatController_create: Options & { body: operations["ChatController_create"]['requestBody']['content']['application/json'] };
  ChatController_remove: Options & { path: operations["ChatController_remove"]['parameters']['path'] };
  ChatController_get: Options & { path: operations["ChatController_get"]['parameters']['path']; query?: operations["ChatController_get"]['parameters']['query'] };
  ChatController_update: Options & { path: operations["ChatController_update"]['parameters']['path']; body: operations["ChatController_update"]['requestBody']['content']['application/json'] };
  ChatController_messages: Options & { path: operations["ChatController_messages"]['parameters']['path']; query?: operations["ChatController_messages"]['parameters']['query'] };
  ChatController_streamMessage: Options & { path: operations["ChatController_streamMessage"]['parameters']['path']; body: operations["ChatController_streamMessage"]['requestBody']['content']['application/json'] };
  CommentsController_list: Options;
  CommentsController_create: Options & { body: operations["CommentsController_create"]['requestBody']['content']['application/json'] };
  CommentsController_delete: Options & { path: operations["CommentsController_delete"]['parameters']['path'] };
  CommentsController_get: Options & { path: operations["CommentsController_get"]['parameters']['path'] };
  CommentsController_update: Options & { path: operations["CommentsController_update"]['parameters']['path']; body: operations["CommentsController_update"]['requestBody']['content']['application/json'] };
  SiteConfigController_getSiteConfig: Options;
  HealthController_getHealth: Options;
  OpenAiCompatibleController_createChatCompletion: Options & { body: operations["OpenAiCompatibleController_createChatCompletion"]['requestBody']['content']['application/json'] };
  ProxyController_forward: Options & { path: operations["ProxyController_forward"]['parameters']['path']; body: operations["ProxyController_forward"]['requestBody']['content']['application/json'] };
  UploadController_upload: Options & { body: FormData };
  UploadController_get: Options & { path: operations["UploadController_get"]['parameters']['path'] };
  UserController_getUserInfo: Options;
  UserController_me: Options;
  UserController_getProfile: Options;
  UserController_updateProfile: Options & { body: operations["UserController_updateProfile"]['requestBody']['content']['application/json'] };
  UserController_getSettings: Options;
  UserController_updateSettings: Options & { body: operations["UserController_updateSettings"]['requestBody']['content']['application/json'] };
  OpenAiCompatibleController_createChatCompletion_v1: Options & { body: operations["OpenAiCompatibleController_createChatCompletion_v1"]['requestBody']['content']['application/json'] };
};
export type ApiInput<Id extends ApiOperationId> = ApiInputs[Id];
type Args<Id extends ApiOperationId> = {} extends ApiInput<Id>
  ? [input?: ApiInput<Id>] : [input: ApiInput<Id>];
type JsonOperation = {
  [Id in ApiOperationId]: (typeof apiOperations)[Id]['contentType'] extends 'application/json' ? Id : never
}[ApiOperationId];
export type ApiResponse<Id extends JsonOperation> = operations[Id]['responses'] extends
  Record<(typeof apiOperations)[Id]['status'], { content: { 'application/json': infer Data } }> ? Data : never;

export type ApiClientOptions = Pick<Options, 'headers' | 'credentials'> & {
  baseUrl?: string;
  /** 只替换匹配的路径前缀，可用于将一组接口转发到同源 BFF。 */
  pathPrefix?: string;
  fetch?: (url: string, init: RequestInit) => Promise<Response>;
};

export class ApiResponseError extends Error {
  readonly response: Response;
  constructor(response: Response) {
    super('HTTP ' + response.status);
    this.response = response;
  }
}

type RequestOptions = Options & { path?: Record<string, string>; query?: object; body?: unknown };

function buildUrl(route: string, options: ApiClientOptions, input: RequestOptions): string {
  const base = options.baseUrl?.replace(/\/+$/, '') ?? '';
  const prefix = options.pathPrefix?.replace(/\/+$/, '') ?? '';
  if (prefix && route !== prefix && !route.startsWith(prefix + '/')) {
    throw new TypeError('Operation is outside the configured path prefix');
  }
  const path = route.slice(prefix.length).replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = input.path?.[name];
    if (!value || value === '.' || value === '..') throw new TypeError('Invalid path parameter: ' + name);
    return encodeURIComponent(value);
  });
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(input.query ?? {})) {
    if (value !== undefined && value !== null) query.set(key, String(value));
  }
  return (base + path || '/') + (query.size ? '?' + query.toString() : '');
}

export function createApiClient(options: ApiClientOptions = {}) {
  // Keep raw responses available for SSE, downloads, redirects and domain errors.
  async function request<Id extends ApiOperationId>(id: Id, ...args: Args<Id>): Promise<Response> {
    const operation: ApiOperation = apiOperations[id];
    const input: RequestOptions = args[0] ?? {};
    const headers = new Headers(options.headers);
    new Headers(input.headers).forEach((value, key) => headers.set(key, value));
    let body: BodyInit | undefined;
    if (operation.requestType === 'multipart/form-data') {
      if (!(input.body instanceof FormData)) throw new TypeError('Expected FormData');
      headers.delete('content-type');
      body = input.body;
    } else if (operation.requestType === 'application/json') {
      headers.set('content-type', 'application/json');
      body = JSON.stringify(input.body);
    }
    const send = options.fetch ?? globalThis.fetch;
    return send(buildUrl(operation.path, options, input), {
      method: operation.method, headers, body, signal: input.signal,
      credentials: input.credentials ?? options.credentials,
    });
  }

  async function json<Id extends JsonOperation>(id: Id, ...args: Args<Id>): Promise<ApiResponse<Id>> {
    const response = await request<Id>(id, ...args);
    if (!response.ok) throw new ApiResponseError(response);
    return response.json();
  }

  return { request, json };
}
