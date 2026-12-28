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
  "NotesStatsController_stats": {"method":"GET","path":"/api/admin/notes/stats","group":"admin-notes","groupLabel":"管理 · 笔记统计","guard":"AdminAccessGuard","roles":["admin"],"requestType":null,"status":200,"contentType":"application/json"},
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
  "AuthController_getCapabilities": {"method":"GET","path":"/api/auth/capabilities","group":"auth","groupLabel":"认证","guard":"RolesGuard","roles":["viewer"],"requestType":null,"status":200,"contentType":"application/json"},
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
  "CatalogController_catalog": {"method":"GET","path":"/api/edu/catalog","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "CatalogController_history": {"method":"GET","path":"/api/edu/catalog/{id}/history","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "CatalogController_addBook": {"method":"POST","path":"/api/edu/catalog/books","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "CatalogController_compose": {"method":"POST","path":"/api/edu/catalog/papers","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "CatalogController_question": {"method":"POST","path":"/api/edu/catalog/questions","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "CatalogController_review": {"method":"POST","path":"/api/edu/catalog/review","group":"edu-catalog","groupLabel":"教育 · 题库和组卷","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_family": {"method":"GET","path":"/api/edu/family","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "FamilyController_assign": {"method":"POST","path":"/api/edu/family/assign","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_createChild": {"method":"POST","path":"/api/edu/family/children","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_changeHomework": {"method":"POST","path":"/api/edu/family/homework","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_homework": {"method":"GET","path":"/api/edu/family/homework/{id}","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "FamilyController_homeworkHistory": {"method":"GET","path":"/api/edu/family/homework/{id}/history/{date}","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "FamilyController_homeworkDevice": {"method":"POST","path":"/api/edu/family/homework/device","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "HomeworkMacController_claim": {"method":"POST","path":"/api/edu/family/homework/mac/claim","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"HomeworkDeviceGuard","roles":[],"requestType":null,"status":201,"contentType":"application/json"},
  "HomeworkMacController_importDraft": {"method":"POST","path":"/api/edu/family/homework/mac/draft","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"HomeworkDeviceGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "HomeworkMacController_draft": {"method":"GET","path":"/api/edu/family/homework/mac/draft/{date}","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"HomeworkDeviceGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "HomeworkMacController_result": {"method":"POST","path":"/api/edu/family/homework/mac/result","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"HomeworkDeviceGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "HomeworkMacController_validate": {"method":"POST","path":"/api/edu/family/homework/mac/validate","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"HomeworkDeviceGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_mark": {"method":"POST","path":"/api/edu/family/mark","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_removeMember": {"method":"POST","path":"/api/edu/family/members/{id}/remove","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":201,"contentType":"application/json"},
  "FamilyController_membership": {"method":"POST","path":"/api/edu/family/membership","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_compose": {"method":"POST","path":"/api/edu/family/papers","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_saveProgress": {"method":"POST","path":"/api/edu/family/progress","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_listProgress": {"method":"GET","path":"/api/edu/family/progress/{id}","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "FamilyController_saveQuestion": {"method":"POST","path":"/api/edu/family/questions","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "FamilyController_saveRun": {"method":"POST","path":"/api/edu/family/runs","group":"edu-family","groupLabel":"教育 · 家庭学习","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "HealthController_getHealth": {"method":"GET","path":"/api/health","group":"health","groupLabel":"健康检查","guard":"public","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "LifeController_change": {"method":"POST","path":"/api/life","group":"life","groupLabel":"家庭 · 清单与设备","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "LifeController_overview": {"method":"GET","path":"/api/life/{id}","group":"life","groupLabel":"家庭 · 清单与设备","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "LifeController_report": {"method":"POST","path":"/api/life/mac","group":"life","groupLabel":"家庭 · 清单与设备","guard":"HomeworkDeviceGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "NotesController_open": {"method":"GET","path":"/api/notes/documents/{id}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_updatePreference": {"method":"PUT","path":"/api/notes/documents/{id}/preference","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "NotesController_history": {"method":"GET","path":"/api/notes/documents/{id}/versions","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_readVersion": {"method":"GET","path":"/api/notes/documents/{id}/versions/{revisionId}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_home": {"method":"GET","path":"/api/notes/home","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_remove": {"method":"DELETE","path":"/api/notes/members/{id}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_changeRole": {"method":"PATCH","path":"/api/notes/members/{id}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "NotesController_accept": {"method":"POST","path":"/api/notes/members/{id}/accept","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":201,"contentType":"application/json"},
  "NotesController_createSpace": {"method":"POST","path":"/api/notes/spaces","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
  "NotesController_list": {"method":"GET","path":"/api/notes/spaces/{spaceId}/documents","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_save": {"method":"PUT","path":"/api/notes/spaces/{spaceId}/documents/{id}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":200,"contentType":"application/json"},
  "NotesController_image": {"method":"POST","path":"/api/notes/spaces/{spaceId}/images","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"multipart/form-data","status":201,"contentType":"application/json"},
  "NotesController_readImage": {"method":"GET","path":"/api/notes/spaces/{spaceId}/images/{id}","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":null,"status":200,"contentType":"application/json"},
  "NotesController_invite": {"method":"POST","path":"/api/notes/spaces/{spaceId}/members","group":"notes","groupLabel":"笔记","guard":"SupabaseAuthGuard","roles":[],"requestType":"application/json","status":201,"contentType":"application/json"},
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
  NotesStatsController_stats: Options;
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
  AuthController_getCapabilities: Options;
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
  CatalogController_catalog: Options;
  CatalogController_history: Options & { path: operations["CatalogController_history"]['parameters']['path'] };
  CatalogController_addBook: Options & { body: operations["CatalogController_addBook"]['requestBody']['content']['application/json'] };
  CatalogController_compose: Options & { body: operations["CatalogController_compose"]['requestBody']['content']['application/json'] };
  CatalogController_question: Options & { body: operations["CatalogController_question"]['requestBody']['content']['application/json'] };
  CatalogController_review: Options & { body: operations["CatalogController_review"]['requestBody']['content']['application/json'] };
  FamilyController_family: Options;
  FamilyController_assign: Options & { body: operations["FamilyController_assign"]['requestBody']['content']['application/json'] };
  FamilyController_createChild: Options & { body: operations["FamilyController_createChild"]['requestBody']['content']['application/json'] };
  FamilyController_changeHomework: Options & { body: operations["FamilyController_changeHomework"]['requestBody']['content']['application/json'] };
  FamilyController_homework: Options & { path: operations["FamilyController_homework"]['parameters']['path']; query?: operations["FamilyController_homework"]['parameters']['query'] };
  FamilyController_homeworkHistory: Options & { path: operations["FamilyController_homeworkHistory"]['parameters']['path']; query?: operations["FamilyController_homeworkHistory"]['parameters']['query'] };
  FamilyController_homeworkDevice: Options & { body: operations["FamilyController_homeworkDevice"]['requestBody']['content']['application/json'] };
  HomeworkMacController_claim: Options;
  HomeworkMacController_importDraft: Options & { body: operations["HomeworkMacController_importDraft"]['requestBody']['content']['application/json'] };
  HomeworkMacController_draft: Options & { path: operations["HomeworkMacController_draft"]['parameters']['path'] };
  HomeworkMacController_result: Options & { body: operations["HomeworkMacController_result"]['requestBody']['content']['application/json'] };
  HomeworkMacController_validate: Options & { body: operations["HomeworkMacController_validate"]['requestBody']['content']['application/json'] };
  FamilyController_mark: Options & { body: operations["FamilyController_mark"]['requestBody']['content']['application/json'] };
  FamilyController_removeMember: Options & { path: operations["FamilyController_removeMember"]['parameters']['path'] };
  FamilyController_membership: Options & { body: operations["FamilyController_membership"]['requestBody']['content']['application/json'] };
  FamilyController_compose: Options & { body: operations["FamilyController_compose"]['requestBody']['content']['application/json'] };
  FamilyController_saveProgress: Options & { body: operations["FamilyController_saveProgress"]['requestBody']['content']['application/json'] };
  FamilyController_listProgress: Options & { path: operations["FamilyController_listProgress"]['parameters']['path'] };
  FamilyController_saveQuestion: Options & { body: operations["FamilyController_saveQuestion"]['requestBody']['content']['application/json'] };
  FamilyController_saveRun: Options & { body: operations["FamilyController_saveRun"]['requestBody']['content']['application/json'] };
  HealthController_getHealth: Options;
  LifeController_change: Options & { body: operations["LifeController_change"]['requestBody']['content']['application/json'] };
  LifeController_overview: Options & { path: operations["LifeController_overview"]['parameters']['path'] };
  LifeController_report: Options & { body: operations["LifeController_report"]['requestBody']['content']['application/json'] };
  NotesController_open: Options & { path: operations["NotesController_open"]['parameters']['path'] };
  NotesController_updatePreference: Options & { path: operations["NotesController_updatePreference"]['parameters']['path']; body: operations["NotesController_updatePreference"]['requestBody']['content']['application/json'] };
  NotesController_history: Options & { path: operations["NotesController_history"]['parameters']['path']; query?: operations["NotesController_history"]['parameters']['query'] };
  NotesController_readVersion: Options & { path: operations["NotesController_readVersion"]['parameters']['path'] };
  NotesController_home: Options;
  NotesController_remove: Options & { path: operations["NotesController_remove"]['parameters']['path'] };
  NotesController_changeRole: Options & { path: operations["NotesController_changeRole"]['parameters']['path']; body: operations["NotesController_changeRole"]['requestBody']['content']['application/json'] };
  NotesController_accept: Options & { path: operations["NotesController_accept"]['parameters']['path'] };
  NotesController_createSpace: Options & { body: operations["NotesController_createSpace"]['requestBody']['content']['application/json'] };
  NotesController_list: Options & { path: operations["NotesController_list"]['parameters']['path']; query?: operations["NotesController_list"]['parameters']['query'] };
  NotesController_save: Options & { path: operations["NotesController_save"]['parameters']['path']; body: operations["NotesController_save"]['requestBody']['content']['application/json'] };
  NotesController_image: Options & { path: operations["NotesController_image"]['parameters']['path']; body: FormData };
  NotesController_readImage: Options & { path: operations["NotesController_readImage"]['parameters']['path'] };
  NotesController_invite: Options & { path: operations["NotesController_invite"]['parameters']['path']; body: operations["NotesController_invite"]['requestBody']['content']['application/json'] };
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
