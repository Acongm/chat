// Generated from contracts/openapi.json. Run api:generate to refresh.
export interface paths {
    "/api/admin/chat/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 对话 · listConversations */
        get: operations["ChatAdminController_listConversations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/chat/conversations/{chatId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 对话 · getConversation */
        get: operations["ChatAdminController_getConversation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/chat/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 对话 · listChatLogs */
        get: operations["ChatAdminController_listChatLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/kb/analysis": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 知识库 · listAnalysis */
        get: operations["KbAdminController_listAnalysis"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/kb/chunks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 知识库 · listChunks */
        get: operations["KbAdminController_listChunks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/kb/failures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 知识库 · listFailures */
        get: operations["KbAdminController_listFailures"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/kb/jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 知识库 · listJobs */
        get: operations["KbAdminController_listJobs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/kb/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 知识库 · getUsage */
        get: operations["KbAdminController_getUsage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/notes/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 笔记统计 · stats */
        get: operations["NotesStatsController_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 概览 · getOverview */
        get: operations["OverviewController_getOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/platform-config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 平台配置 · getConfig */
        get: operations["PlatformConfigAdminController_getConfig"];
        /** 管理 · 平台配置 · updateConfig */
        put: operations["PlatformConfigAdminController_updateConfig"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/request-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 接口监控 · listLogs */
        get: operations["RequestLogsController_listLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/request-logs/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 接口监控 · getStats */
        get: operations["RequestLogsController_getStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/routes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 接口调试 · listRoutes */
        get: operations["RoutesController_listRoutes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/tables": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 数据表 · listTables */
        get: operations["AdminDataController_listTables"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/tables/{tableKey}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 数据表 · listRows */
        get: operations["AdminDataController_listRows"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/tables/{tableKey}/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 数据表 · getRow */
        get: operations["AdminDataController_getRow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 用户 · listPlatformUsers */
        get: operations["UsersAdminController_listPlatformUsers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/local": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 管理 · 用户 · listLocalUsers */
        get: operations["UsersAdminController_listLocalUsers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/purge-ghosts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 管理 · 用户 · purgeGhostUsers */
        post: operations["UsersAdminController_purgeGhostUsers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/chat": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** AI · chat */
        post: operations["AiController_chat"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/chat/client-labels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** AI · list */
        get: operations["ClientLabelsController_list"];
        put?: never;
        /** AI · create */
        post: operations["ClientLabelsController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/chat/client-labels/{clientId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** AI · get */
        get: operations["ClientLabelsController_get"];
        put?: never;
        post?: never;
        /** AI · delete */
        delete: operations["ClientLabelsController_delete"];
        options?: never;
        head?: never;
        /** AI · update */
        patch: operations["ClientLabelsController_update"];
        trace?: never;
    };
    "/api/ai/chat/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** AI · list */
        get: operations["ChatLogsController_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/chat/logs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** AI · get */
        get: operations["ChatLogsController_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** AI · createSummary */
        post: operations["AiController_createSummary"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/v1/chat": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** AI · chat */
        post: operations["AiV1Controller_chat"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/v1/chat/stream": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** AI · stream */
        post: operations["AiV1Controller_stream"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/capabilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · getCapabilities */
        get: operations["AuthController_getCapabilities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 认证 · login */
        post: operations["AuthController_login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · me */
        get: operations["AuthController_me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/mode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · mode */
        get: operations["AuthController_mode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/oauth/{provider}/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · callback */
        get: operations["OAuthController_callback"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/oauth/{provider}/exchange": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 认证 · exchange */
        post: operations["OAuthController_exchange"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/oauth/{provider}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · start */
        get: operations["OAuthController_start"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/oauth/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 认证 · claim */
        post: operations["OAuthController_claim"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/oauth/providers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · providers */
        get: operations["OAuthController_providers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/public-config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · publicConfig */
        get: operations["AuthController_publicConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/roles/admin-check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · adminCheck */
        get: operations["AuthController_adminCheck"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/roles/editor-check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · editorCheck */
        get: operations["AuthController_editorCheck"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/session": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · session */
        get: operations["AuthController_session"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/userinfo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 认证 · userinfo */
        get: operations["AuthController_userinfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chat/threads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 对话 · list */
        get: operations["ChatThreadsController_list"];
        put?: never;
        /** 对话 · create */
        post: operations["ChatThreadsController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chat/threads/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 对话 · get */
        get: operations["ChatThreadsController_get"];
        put?: never;
        post?: never;
        /** 对话 · remove */
        delete: operations["ChatThreadsController_remove"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chat/threads/{id}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 对话 · appendMessage */
        post: operations["ChatThreadsController_appendMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chat/threads/{id}/messages/stream": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 对话 · streamMessage */
        post: operations["ChatThreadsController_streamMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 对话 · list */
        get: operations["ChatController_list"];
        put?: never;
        /** 对话 · create */
        post: operations["ChatController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chats/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 对话 · get */
        get: operations["ChatController_get"];
        put?: never;
        post?: never;
        /** 对话 · remove */
        delete: operations["ChatController_remove"];
        options?: never;
        head?: never;
        /** 对话 · update */
        patch: operations["ChatController_update"];
        trace?: never;
    };
    "/api/chats/{id}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 对话 · messages */
        get: operations["ChatController_messages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/chats/{id}/messages/stream": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 对话 · streamMessage */
        post: operations["ChatController_streamMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 评论 · list */
        get: operations["CommentsController_list"];
        put?: never;
        /** 评论 · create */
        post: operations["CommentsController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/comments/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 评论 · get */
        get: operations["CommentsController_get"];
        put?: never;
        post?: never;
        /** 评论 · delete */
        delete: operations["CommentsController_delete"];
        options?: never;
        head?: never;
        /** 评论 · update */
        patch: operations["CommentsController_update"];
        trace?: never;
    };
    "/api/config/site": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 站点配置 · getSiteConfig */
        get: operations["SiteConfigController_getSiteConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 题库和组卷 · catalog */
        get: operations["CatalogController_catalog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog/{id}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 题库和组卷 · history */
        get: operations["CatalogController_history"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog/books": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 题库和组卷 · addBook */
        post: operations["CatalogController_addBook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog/papers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 题库和组卷 · compose */
        post: operations["CatalogController_compose"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 题库和组卷 · question */
        post: operations["CatalogController_question"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/catalog/review": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 题库和组卷 · review */
        post: operations["CatalogController_review"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 家庭学习 · family */
        get: operations["FamilyController_family"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/assign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · assign */
        post: operations["FamilyController_assign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/children": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · createChild */
        post: operations["FamilyController_createChild"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · changeHomework */
        post: operations["FamilyController_changeHomework"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 家庭学习 · homework */
        get: operations["FamilyController_homework"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/{id}/history/{date}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 家庭学习 · homeworkHistory */
        get: operations["FamilyController_homeworkHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/device": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · homeworkDevice */
        post: operations["FamilyController_homeworkDevice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/mac/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · claim */
        post: operations["HomeworkMacController_claim"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/mac/draft": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · importDraft */
        post: operations["HomeworkMacController_importDraft"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/mac/draft/{date}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 家庭学习 · draft */
        get: operations["HomeworkMacController_draft"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/mac/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · result */
        post: operations["HomeworkMacController_result"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/homework/mac/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · validate */
        post: operations["HomeworkMacController_validate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/mark": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · mark */
        post: operations["FamilyController_mark"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/members/{id}/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · removeMember */
        post: operations["FamilyController_removeMember"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/membership": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · membership */
        post: operations["FamilyController_membership"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/papers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · compose */
        post: operations["FamilyController_compose"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/progress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · saveProgress */
        post: operations["FamilyController_saveProgress"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/progress/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 教育 · 家庭学习 · listProgress */
        get: operations["FamilyController_listProgress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · saveQuestion */
        post: operations["FamilyController_saveQuestion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/edu/family/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 教育 · 家庭学习 · saveRun */
        post: operations["FamilyController_saveRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 健康检查 · getHealth */
        get: operations["HealthController_getHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/life": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 家庭 · 清单与设备 · change */
        post: operations["LifeController_change"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/life/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 家庭 · 清单与设备 · overview */
        get: operations["LifeController_overview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/life/mac": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 家庭 · 清单与设备 · report */
        post: operations["LifeController_report"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/documents/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · open */
        get: operations["NotesController_open"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/documents/{id}/preference": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 笔记 · updatePreference */
        put: operations["NotesController_updatePreference"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/documents/{id}/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · history */
        get: operations["NotesController_history"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/documents/{id}/versions/{revisionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · readVersion */
        get: operations["NotesController_readVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/home": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · home */
        get: operations["NotesController_home"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/members/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 笔记 · remove */
        delete: operations["NotesController_remove"];
        options?: never;
        head?: never;
        /** 笔记 · changeRole */
        patch: operations["NotesController_changeRole"];
        trace?: never;
    };
    "/api/notes/members/{id}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 笔记 · accept */
        post: operations["NotesController_accept"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 笔记 · createSpace */
        post: operations["NotesController_createSpace"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces/{spaceId}/documents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · list */
        get: operations["NotesController_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces/{spaceId}/documents/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 笔记 · save */
        put: operations["NotesController_save"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces/{spaceId}/images": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 笔记 · image */
        post: operations["NotesController_image"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces/{spaceId}/images/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 笔记 · readImage */
        get: operations["NotesController_readImage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notes/spaces/{spaceId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 笔记 · invite */
        post: operations["NotesController_invite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/openai/v1/chat/completions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 其他 · createChatCompletion */
        post: operations["OpenAiCompatibleController_createChatCompletion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/proxy/{provider}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 代理 · forward */
        post: operations["ProxyController_forward"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/upload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 上传 · upload */
        post: operations["UploadController_upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/upload/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 上传 · get */
        get: operations["UploadController_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 用户中心 · getUserInfo */
        get: operations["UserController_getUserInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 用户中心 · me */
        get: operations["UserController_me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 用户中心 · getProfile */
        get: operations["UserController_getProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** 用户中心 · updateProfile */
        patch: operations["UserController_updateProfile"];
        trace?: never;
    };
    "/api/user/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 用户中心 · getSettings */
        get: operations["UserController_getSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** 用户中心 · updateSettings */
        patch: operations["UserController_updateSettings"];
        trace?: never;
    };
    "/v1/chat/completions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** OpenAPI · createChatCompletion */
        post: operations["OpenAiCompatibleController_createChatCompletion_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AdminListChatLogsDto: {
            clientId?: string;
            conversationId?: string;
            from?: string;
            page?: number;
            pagePath?: string;
            pageSize?: number;
            q?: string;
            to?: string;
            userId?: string;
        };
        AdminRouteEntry: {
            controllerName: string;
            group: string;
            groupLabel: string;
            handlerName: string;
            method: string;
            path: string;
        };
        AiStreamEvent: {
            conversationId?: string;
            enableThinking?: boolean;
            model: string;
            provider: string;
            requestId?: string;
            /** @constant */
            type: "meta";
        } | {
            sources: components["schemas"]["ChatSource"][];
            /** @constant */
            type: "sources";
        } | {
            content: string;
            /** @constant */
            type: "thinking";
        } | {
            content: string;
            /** @constant */
            type: "delta";
        } | {
            completionTokens: number;
            promptTokens: number;
            totalTokens: number;
            /** @constant */
            type: "usage";
        } | {
            /** @constant */
            type: "done";
        } | {
            message: string;
            /** @constant */
            type: "error";
        };
        AuthUserRow: {
            avatar_url: null | string;
            created_at: string;
            disabled: boolean;
            email: string;
            id: string;
            name: null | string;
            provider: string;
            provider_user_id: null | string;
            role: string;
            updated_at: string;
            username: null | string;
        };
        ChangeNoteRoleDto: {
            /** @enum {string} */
            role: "editor" | "viewer";
        };
        ChatContextDto: {
            moduleKey?: string;
            pagePath?: string;
            /** @enum {string} */
            scope?: "article" | "module";
            tags?: string[];
            title?: string;
        };
        ChatDto: {
            context?: components["schemas"]["ChatContextDto"];
            enableWebSearch?: boolean;
            messages?: components["schemas"]["ChatMessageDto"][];
            prompt?: string;
        };
        ChatLogClientLabel: {
            label: string;
            note?: string;
        };
        ChatLogContext: {
            contentHash?: string;
            moduleKey?: string;
            pagePath?: string;
            scope?: string;
            tags?: string[];
            title?: string;
        };
        ChatLogRecord: {
            assistantMessage: string;
            callSource: string;
            clientId?: string;
            completionTokens?: number;
            context?: components["schemas"]["ChatLogContext"];
            conversationId?: string;
            createdAt: string;
            enableWebSearch: boolean;
            endpoint: string;
            id: string;
            model?: string;
            origin?: string;
            promptTokens?: number;
            provider?: string;
            requestId?: string;
            sources?: components["schemas"]["ChatLogSource"][];
            thinking?: string;
            totalTokens?: number;
            updatedAt: string;
            userAgent?: string;
            userId?: string;
            userMessage: string;
        };
        ChatLogSource: {
            title: string;
            url: string;
        };
        ChatMessageDto: {
            content: string;
            /** @enum {string} */
            role: "user" | "system" | "assistant";
        };
        ChatMessageRecord: {
            chat_id: string;
            client_message_id: null | string;
            created_at: string;
            id: string;
            metadata: {
                [key: string]: unknown;
            };
            parent_message_id: null | string;
            parts: (({
                source?: unknown;
                text?: unknown;
                type: string;
            } & {
                [key: string]: unknown;
            }) | ({
                source?: unknown;
                text: string;
                /** @constant */
                type: "text";
            } & {
                [key: string]: unknown;
            }) | ({
                source?: unknown;
                text: string;
                /** @constant */
                type: "reasoning";
            } & {
                [key: string]: unknown;
            }) | ({
                source: components["schemas"]["ChatSource"];
                text?: unknown;
                /** @constant */
                type: "source";
            } & {
                [key: string]: unknown;
            }))[];
            /** @enum {string} */
            role: "user" | "system" | "assistant" | "tool";
            user_id: string;
        };
        ChatPageQueryDto: {
            after?: string;
            before?: string;
            limit?: number;
            /** @enum {string} */
            order?: "asc" | "desc";
        };
        ChatRecord: {
            created_at: string;
            id: string;
            metadata: {
                [key: string]: unknown;
            };
            module_key: null | string;
            page_path: null | string;
            title: null | string;
            updated_at: string;
            user_id: string;
        };
        ChatSource: {
            snippet?: string;
            title: string;
            url: string;
        };
        ChatStreamEvent: {
            conversationId?: string;
            enableThinking?: boolean;
            model: string;
            provider: string;
            requestId?: string;
            /** @constant */
            type: "meta";
        } | {
            sources: components["schemas"]["ChatSource"][];
            /** @constant */
            type: "sources";
        } | {
            content: string;
            /** @constant */
            type: "thinking";
        } | {
            content: string;
            /** @constant */
            type: "delta";
        } | {
            completionTokens: number;
            promptTokens: number;
            totalTokens: number;
            /** @constant */
            type: "usage";
        } | {
            message: string;
            /** @constant */
            type: "error";
        } | {
            code: string;
            message: string;
            /** @constant */
            type: "error";
        } | {
            sources: {
                title: string;
                url: string;
            }[];
            /** @constant */
            type: "sources";
        } | {
            chatId: string;
            clientMessageId?: string;
            messageId: string;
            replayed: boolean;
            runId: string;
            /** @constant */
            type: "persisted";
        } | {
            replayed: boolean;
            runId: string;
            /** @constant */
            status: "complete";
            /** @constant */
            type: "done";
        } | {
            chatId: string;
            clientMessageId?: string;
            messageId: string;
            reused: boolean;
            runId: string;
            /** @constant */
            type: "user-persisted";
        } | {
            chatId: string;
            clientMessageId?: string;
            messageId: string;
            runId: string;
            /** @constant */
            type: "persisted";
        } | {
            runId: string;
            /** @constant */
            status: "complete";
            /** @constant */
            type: "done";
        };
        ChatThreadRecord: {
            callSource: string;
            clientId?: string;
            conversationId?: string;
            createdAt: string;
            id: string;
            metadata?: {
                [key: string]: unknown;
            };
            moduleKey?: string;
            pagePath?: string;
            title?: string;
            updatedAt: string;
            userId?: string;
        };
        ChatV1ContextDto: {
            content?: string;
            contentHash?: string;
            moduleKey?: string;
            pagePath?: string;
            /** @enum {string} */
            scope?: "article" | "module";
            tags?: string[];
            title?: string;
        };
        ChatV1Dto: {
            context?: components["schemas"]["ChatV1ContextDto"];
            conversationId?: string;
            enableThinking?: boolean;
            enableWebSearch?: boolean;
            /** @enum {string} */
            historyMode?: "short" | "long";
            maxTokens?: number;
            messages?: components["schemas"]["ChatV1MessageDto"][];
            /** @enum {string} */
            model?: "deepseek-flash" | "deepseek-v4-pro";
            prompt?: string;
        };
        ChatV1MessageDto: {
            content: string;
            /** @enum {string} */
            role: "user" | "assistant";
        };
        ClaimOAuthThreadsDto: {
            clientId?: string;
        };
        ClientLabelRecord: {
            clientId: string;
            createdAt: string;
            id: string;
            label: string;
            note?: string;
            updatedAt: string;
        };
        CommentRecord: {
            author: string;
            content: string;
            createdAt: string;
            id: string;
            updatedAt: string;
        };
        CountAggregate: {
            count: number;
            key: string;
        };
        CoverageAggregate: {
            chunkCount: number;
            path: string;
            tokenSum: number;
        };
        CreateChatDto: {
            metadata?: {
                [key: string]: unknown;
            };
            moduleKey?: string;
            pagePath?: string;
            title?: string;
        };
        CreateChatMessageDto: {
            assistantMessageId?: string;
            clientMessageId?: string;
            content: string;
            context?: components["schemas"]["ChatV1ContextDto"];
            enableThinking?: boolean;
            enableWebSearch?: boolean;
            maxTokens?: number;
            /** @enum {string} */
            model?: "deepseek-flash" | "deepseek-v4-pro";
            parentMessageId?: string;
            /** Format: uuid */
            runId?: string;
        };
        CreateChatThreadDto: {
            conversationId?: string;
            moduleKey?: string;
            pagePath?: string;
            title?: string;
        };
        CreateClientLabelDto: {
            clientId: string;
            label: string;
            note?: string;
        };
        CreateCommentDto: {
            author?: string;
            content: string;
        };
        CreateNoteSpaceDto: {
            /** @enum {string} */
            kind: "personal" | "team";
            name: string;
        };
        CreateThreadMessageDto: {
            content: string;
            context?: components["schemas"]["ChatV1ContextDto"];
            enableThinking?: boolean;
            enableWebSearch?: boolean;
            maxTokens?: number;
        };
        HttpError: {
            code?: string;
            message: string | string[];
            /** @constant */
            ok: false;
            path: string;
            requestId: string;
            statusCode: number;
            timestamp: string;
        } & {
            [key: string]: unknown;
        };
        InviteNoteMemberDto: {
            email: string;
            /** @enum {string} */
            role: "editor" | "viewer";
        };
        KbAnalysisRow: {
            content_type: null | string;
            created_at: string;
            difficulty: null | string;
            id: string;
            key_points?: string[];
            keywords: unknown;
            path: string;
            /** @enum {string} */
            source?: "supabase" | "portal-static";
            status?: null | string;
            summary: null | string;
            tech_stack?: string[];
            title: null | string;
            updated_at: string;
        };
        KbChunkRow: {
            chunk_index: number;
            content: string;
            created_at: string;
            heading: null | string;
            id: string;
            path: string;
            token_count: null | number;
        };
        KbUsageQueryDto: {
            days?: number;
            limit?: number;
        };
        ListAdminTableDto: {
            page?: number;
            pageSize?: number;
            search?: string;
        };
        ListChatLogsDto: {
            clientId?: string;
            conversationId?: string;
            endpoint?: string;
            from?: string;
            page?: number;
            pagePath?: string;
            to?: string;
        };
        ListConversationsDto: {
            page?: number;
            pageSize?: number;
            search?: string;
        };
        ListKbAnalysisDto: {
            page?: number;
            pageSize?: number;
            search?: string;
        };
        ListKbChunksDto: {
            page?: number;
            pageSize?: number;
            path?: string;
        };
        ListKbFailuresDto: {
            page?: number;
            pageSize?: number;
            path?: string;
        };
        ListKbJobsDto: {
            jobType?: string;
            page?: number;
            pageSize?: number;
            status?: string;
        };
        ListLocalUsersDto: {
            page?: number;
            pageSize?: number;
        };
        ListNotesDto: {
            offset?: string;
            search?: string;
        };
        ListPlatformUsersDto: {
            /** @enum {string} */
            activity?: "active" | "ghost" | "all";
            /** @enum {string} */
            anonymous?: "true" | "false";
            page?: number;
            pageSize?: number;
            q?: string;
        };
        ListRequestLogsDto: {
            limit?: number;
            path?: string;
            sinceId?: number;
            status?: number;
        };
        LoginDto: {
            email?: string;
            password?: string;
            username?: string;
        };
        NotePreferenceDto: {
            favorite?: boolean;
        };
        OAuthExchangeDto: {
            code: string;
            redirectUri?: string;
        };
        OpenAiChatCompletionRequest: {
            messages: {
                content?: unknown;
                role: string;
            }[];
            model?: string;
        } & {
            [key: string]: unknown;
        };
        PlatformUserItem: {
            cid?: string;
            createdAt?: string;
            email?: string;
            hasChats?: boolean;
            id: string;
            isAnonymous: boolean;
            isGhost?: boolean;
            lastSignInAt?: string;
            providers: string[];
            /** @enum {string} */
            role: "anonymous" | "viewer" | "editor" | "admin";
        };
        ProxyRequestDto: {
            body?: unknown;
            headers?: {
                [key: string]: string;
            };
            /** @enum {string} */
            method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
            path?: string;
        };
        PurgeGhostUsersDto: {
            /** @enum {string} */
            dryRun?: "true" | "false";
        };
        RequestLogCallerKindStat: {
            avg_duration_ms: number;
            caller_kind: string;
            count: number;
        };
        RequestLogCallSourceStat: {
            avg_duration_ms: number;
            call_source: string;
            count: number;
        };
        RequestLogPathStat: {
            avg_duration_ms: number;
            count: number;
            errors: number;
            max_duration_ms?: number;
            method: string;
            p95_ms?: number;
            path: string;
        };
        RequestLogRouteGroupStat: {
            avg_duration_ms: number;
            count: number;
            errors: number;
            p95_ms?: number;
            route_group: string;
        };
        RequestLogRow: {
            call_source: null | string;
            caller_kind: null | string;
            client_id: null | string;
            created_at: string;
            duration_ms: number;
            error_message: null | string;
            id: number;
            is_stream: boolean;
            method: string;
            origin: null | string;
            path: string;
            request_id: null | string;
            route_group: null | string;
            status_code: number;
            user_agent: null | string;
            user_id: null | string;
        };
        RequestLogStatsDto: {
            excludeStream?: boolean;
            pathLimit?: number;
            /** @enum {string} */
            pathSort?: "count" | "avg_duration" | "p95" | "max_duration" | "errors";
            /** @enum {string} */
            pathSortOrder?: "asc" | "desc";
            /** @enum {string} */
            window?: "24h" | "7d" | "30d";
        };
        ServiceCallerKeyDto: {
            id: string;
            key?: null | string;
        };
        SiteDomainsConfig: {
            api: string;
            auth: string;
            chat: string;
            dochub: string;
            portal: string;
        };
        SiteLimitBucket: {
            chatPerDay: number;
        };
        SiteLimitsConfig: {
            anon: components["schemas"]["SiteLimitBucket"];
            user: components["schemas"]["SiteLimitBucket"];
        };
        SiteOAuthConfig: {
            claimThreads: boolean;
            providers: ("github" | "google")[];
        };
        SkillDto: {
            content: string;
            enabled: boolean;
            id: string;
            name: string;
        };
        StoredFile: {
            contentType: string;
            filename: string;
            key: string;
            size: number;
            url?: string;
        };
        SummaryDto: {
            content: string;
            path?: string;
            title?: string;
        };
        SyncFailureRow: {
            context: unknown;
            created_at: string;
            failure_code: string;
            id: string;
            job_id: null | string;
            next_retry_at: null | string;
            path: null | string;
            reason: string;
            resolved_at: null | string;
            retry_count: number;
        };
        SyncJobRow: {
            created_at: string;
            error: null | string;
            finished_at: null | string;
            id: string;
            job_type: string;
            payload: unknown;
            result: unknown;
            /** @enum {string} */
            source?: "supabase" | "portal-static";
            started_at: null | string;
            status: string;
            trigger_source: string;
            updated_at: string;
        };
        SyncJobSummary: {
            created_at: string;
            finished_at: null | string;
            id: string;
            job_type: string;
            /** @enum {string} */
            source?: "supabase" | "portal-static";
            status: string;
        };
        ThreadMessageRecord: {
            content: string;
            createdAt: string;
            id: string;
            metadata?: {
                [key: string]: unknown;
            };
            model?: string;
            provider?: string;
            /** @enum {string} */
            role: "user" | "system" | "assistant" | "tool";
            sources?: {
                title: string;
                url: string;
            }[];
            thinking?: string;
            threadId: string;
            tokenInput?: number;
            tokenOutput?: number;
            updatedAt: string;
        };
        ThreadStreamEvent: {
            conversationId?: string;
            enableThinking?: boolean;
            model: string;
            provider: string;
            requestId?: string;
            /** @constant */
            type: "meta";
        } | {
            sources: components["schemas"]["ChatSource"][];
            /** @constant */
            type: "sources";
        } | {
            content: string;
            /** @constant */
            type: "thinking";
        } | {
            content: string;
            /** @constant */
            type: "delta";
        } | {
            completionTokens: number;
            promptTokens: number;
            totalTokens: number;
            /** @constant */
            type: "usage";
        } | {
            /** @constant */
            type: "done";
        } | {
            message: string;
            /** @constant */
            type: "error";
        } | {
            messageId: string;
            threadId: string;
            /** @constant */
            type: "persisted";
        };
        UpdateChatDto: {
            metadata?: {
                [key: string]: unknown;
            };
            moduleKey?: string;
            pagePath?: string;
            title?: string;
        };
        UpdateClientLabelDto: {
            label?: string;
            note?: string;
        };
        UpdateCommentDto: {
            author?: string;
            content?: string;
        };
        UpdatePlatformRuntimeConfigDto: {
            config?: {
                [key: string]: unknown;
            };
            secrets?: {
                [key: string]: null | string;
            };
            serviceCallerKeys?: components["schemas"]["ServiceCallerKeyDto"][];
        };
        UpdateUserProfileDto: {
            /** Format: uri */
            avatarUrl?: null | string;
            displayName?: null | string;
            preferences?: {
                [key: string]: unknown;
            };
        };
        UpdateUserSettingsDto: {
            defaultModel?: null | string;
            defaultPrompt?: null | string;
            language?: string;
            preferences?: {
                [key: string]: unknown;
            };
            skills?: null | components["schemas"]["SkillDto"][];
            /** @enum {string} */
            theme?: "system" | "light" | "dark";
        };
        WriteNoteDto: {
            body: {
                [key: string]: unknown;
            };
            /** Format: uuid */
            expected?: null | string;
            /** @enum {string} */
            kind: "folder" | "note";
            /** Format: uuid */
            parent?: null | string;
            /** Format: uuid */
            requestId: string;
            /** @enum {string} */
            state: "open" | "archive" | "trash";
            title: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    ChatAdminController_listConversations: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                search?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        items: {
                            createdAt: string;
                            id: string;
                            isAnonymous: boolean;
                            messageCount: number;
                            moduleKey: null | string;
                            pagePath: null | string;
                            title: null | string;
                            updatedAt: string;
                            userEmail?: string;
                            userId: string;
                        }[];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatAdminController_getConversation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chatId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        chat: {
                            createdAt: string;
                            id: string;
                            isAnonymous: boolean;
                            moduleKey: null | string;
                            pagePath: null | string;
                            title: null | string;
                            updatedAt: string;
                            userEmail?: string;
                            userId: string;
                        };
                        messageCount: number;
                        messageLimit: number;
                        messages: {
                            createdAt: string;
                            id: string;
                            metadata: unknown;
                            parts: unknown;
                            role: string;
                            textPreview: string;
                        }[];
                        messagesTruncated: boolean;
                        runs: {
                            completedAt: null | string;
                            error: null | string;
                            id: string;
                            startedAt: string;
                            status: string;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatAdminController_listChatLogs: {
        parameters: {
            query?: {
                clientId?: string;
                conversationId?: string;
                from?: string;
                page?: number;
                pagePath?: string;
                pageSize?: number;
                q?: string;
                to?: string;
                userId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            anonKey?: string;
                            assistantMessage: string;
                            clientId: null | string;
                            clientLabel?: string;
                            completionTokens: null | number;
                            conversationId: null | string;
                            createdAt: string;
                            endpoint: string;
                            id: string;
                            isAnonymous: boolean;
                            origin?: string;
                            pagePath?: string;
                            promptTokens: null | number;
                            sources: unknown;
                            totalTokens: null | number;
                            userAgent?: string;
                            userEmail?: string;
                            userId: null | string;
                            userMessage: string;
                        }[];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    KbAdminController_listAnalysis: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                search?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["KbAnalysisRow"][];
                        page: number;
                        pageSize: number;
                        source: null;
                        total: number;
                        totalPages: number;
                    } | {
                        items: {
                            content_type: null | string;
                            created_at: string;
                            difficulty: null | string;
                            id: string;
                            key_points: string[];
                            keywords: string[];
                            path: string;
                            /** @constant */
                            source: "portal-static";
                            status: null | string;
                            summary: null | string;
                            tech_stack: string[];
                            title: null | string;
                            updated_at: string;
                        }[];
                        page: number;
                        pageSize: number;
                        /** @constant */
                        source: "portal-static";
                        total: number;
                        totalPages: number;
                    } | {
                        items: {
                            content_type: null | string;
                            created_at: string;
                            difficulty: null | string;
                            id: string;
                            key_points?: string[];
                            keywords: unknown;
                            path: string;
                            /** @constant */
                            source: "supabase";
                            status?: null | string;
                            summary: null | string;
                            tech_stack?: string[];
                            title: null | string;
                            updated_at: string;
                        }[];
                        page: number;
                        pageSize: number;
                        /** @constant */
                        source: "supabase";
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    KbAdminController_listChunks: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                path?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        items: components["schemas"]["KbChunkRow"][];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    KbAdminController_listFailures: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                path?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        items: components["schemas"]["SyncFailureRow"][];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    KbAdminController_listJobs: {
        parameters: {
            query?: {
                jobType?: string;
                page?: number;
                pageSize?: number;
                status?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["SyncJobRow"][];
                        page: number;
                        pageSize: number;
                        source: null;
                        total: number;
                        totalPages: number;
                    } | {
                        items: components["schemas"]["SyncJobRow"][];
                        page: number;
                        pageSize: number;
                        /** @constant */
                        source: "portal-static";
                        total: number;
                        totalPages: number;
                    } | {
                        items: {
                            created_at: string;
                            error: null | string;
                            finished_at: null | string;
                            id: string;
                            job_type: string;
                            payload: unknown;
                            result: unknown;
                            /** @constant */
                            source: "supabase";
                            started_at: null | string;
                            status: string;
                            trigger_source: string;
                            updated_at: string;
                        }[];
                        page: number;
                        pageSize: number;
                        /** @constant */
                        source: "supabase";
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    KbAdminController_getUsage: {
        parameters: {
            query?: {
                days?: number;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        chatPages: components["schemas"]["CountAggregate"][];
                        citations: components["schemas"]["CountAggregate"][];
                        coverage: components["schemas"]["CoverageAggregate"][];
                        days: number;
                        limit: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesStatsController_stats: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        attachments: number;
                        documents: number;
                        personalSpaces: number;
                        storageBytes: number;
                        teamSpaces: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OverviewController_getOverview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        chatLogs24hCount: null | number;
                        chatLogsTodayCount: null | number;
                        chatsCount: null | number;
                        kbAnalysisCount: null | number;
                        kbChunksCount: null | number;
                        kbSource: null | "supabase" | "portal-static";
                        latestSyncJob: null | components["schemas"]["SyncJobSummary"];
                        messagesCount: null | number;
                        requestLogErrorRate24h: null | number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    PlatformConfigAdminController_getConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        config: {
                            callers: {
                                allowedCallSources: string[];
                                serviceCallers: {
                                    id: string;
                                }[];
                            };
                            chat: {
                                baseUrl: string;
                                maxTokensDefault: number;
                                model: string;
                                /** @enum {string} */
                                provider: "mock" | "openai" | "custom";
                                thinkingMaxTokens: number;
                            };
                            knowledgeBase: {
                                portalServiceId: string;
                                summariesUrl: string;
                            };
                            openApi: {
                                completionsPathEnabled: boolean;
                                enabled: boolean;
                            };
                            webSearch: {
                                enabled: boolean;
                            };
                        };
                        schemaVersion: number;
                        secrets: {
                            [key: string]: {
                                configured: boolean;
                                preview: null | string;
                            };
                        };
                        serviceCallerSecrets: {
                            configured: boolean;
                            id: string;
                            preview: null | string;
                        }[];
                        /** @enum {string} */
                        source: "database" | "environment";
                        updatedAt: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    PlatformConfigAdminController_updateConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlatformRuntimeConfigDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        config: {
                            callers: {
                                allowedCallSources: string[];
                                serviceCallers: {
                                    id: string;
                                }[];
                            };
                            chat: {
                                baseUrl: string;
                                maxTokensDefault: number;
                                model: string;
                                /** @enum {string} */
                                provider: "mock" | "openai" | "custom";
                                thinkingMaxTokens: number;
                            };
                            knowledgeBase: {
                                portalServiceId: string;
                                summariesUrl: string;
                            };
                            openApi: {
                                completionsPathEnabled: boolean;
                                enabled: boolean;
                            };
                            webSearch: {
                                enabled: boolean;
                            };
                        };
                        schemaVersion: number;
                        secrets: {
                            [key: string]: {
                                configured: boolean;
                                preview: null | string;
                            };
                        };
                        serviceCallerSecrets: {
                            configured: boolean;
                            id: string;
                            preview: null | string;
                        }[];
                        /** @enum {string} */
                        source: "database" | "environment";
                        updatedAt: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    RequestLogsController_listLogs: {
        parameters: {
            query?: {
                limit?: number;
                path?: string;
                sinceId?: number;
                status?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                    } | {
                        /** @constant */
                        enabled: false;
                        /** @constant */
                        reason: "migration_missing";
                    } | {
                        /** @constant */
                        enabled: true;
                        items: components["schemas"]["RequestLogRow"][];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    RequestLogsController_getStats: {
        parameters: {
            query?: {
                excludeStream?: boolean;
                pathLimit?: number;
                pathSort?: "count" | "avg_duration" | "p95" | "max_duration" | "errors";
                pathSortOrder?: "asc" | "desc";
                window?: "24h" | "7d" | "30d";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                    } | {
                        /** @constant */
                        enabled: false;
                        /** @constant */
                        reason: "migration_missing";
                    } | {
                        /** @constant */
                        enabled: false;
                        /** @constant */
                        reason: "stats_fn_missing";
                    } | {
                        /** @constant */
                        enabled: true;
                        stats: {
                            avgDurationMs: number;
                            byCallerKind: components["schemas"]["RequestLogCallerKindStat"][];
                            byCallSource: components["schemas"]["RequestLogCallSourceStat"][];
                            byPath: components["schemas"]["RequestLogPathStat"][];
                            byRouteGroup: components["schemas"]["RequestLogRouteGroupStat"][];
                            errorCount: number;
                            errorRate: number;
                            excludeStream: boolean;
                            /** @enum {string} */
                            pathSort: "count" | "errors" | "avg_duration" | "p95" | "max_duration";
                            /** @enum {string} */
                            pathSortOrder: "asc" | "desc";
                            since: string;
                            total: number;
                            /** @enum {string} */
                            window: "7d" | "24h" | "30d";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    RoutesController_listRoutes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["AdminRouteEntry"][];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AdminDataController_listTables: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            description: string;
                            key: string;
                            label: string;
                            table: string;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AdminDataController_listRows: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                search?: string;
            };
            header?: never;
            path: {
                tableKey: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            [key: string]: unknown;
                        }[];
                        page: number;
                        pageSize: number;
                        table: {
                            description: string;
                            key: string;
                            label: string;
                            table: string;
                        };
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AdminDataController_getRow: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                tableKey: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        item: {
                            [key: string]: unknown;
                        };
                        table: {
                            description: string;
                            key: string;
                            label: string;
                            table: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UsersAdminController_listPlatformUsers: {
        parameters: {
            query?: {
                activity?: "active" | "ghost" | "all";
                anonymous?: "true" | "false";
                page?: number;
                pageSize?: number;
                q?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        activeCount: number;
                        /** @constant */
                        enabled: true;
                        ghostCount: number;
                        items: components["schemas"]["PlatformUserItem"][];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    } | {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        activeCount: number;
                        /** @constant */
                        enabled: true;
                        ghostCount: number;
                        items: components["schemas"]["PlatformUserItem"][];
                        page: number;
                        pageSize: number;
                        total: number;
                        /** @constant */
                        totalApproximate: true;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UsersAdminController_listLocalUsers: {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        items: components["schemas"]["AuthUserRow"][];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UsersAdminController_purgeGhostUsers: {
        parameters: {
            query?: {
                dryRun?: "true" | "false";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        enabled: false;
                        reason: string;
                    } | {
                        candidateCount: number;
                        deleted: number;
                        /** @constant */
                        dryRun: true;
                        /** @constant */
                        enabled: true;
                        ids: string[];
                        skipped: number;
                    } | {
                        candidateCount: number;
                        deleted: number;
                        /** @constant */
                        dryRun: false;
                        /** @constant */
                        enabled: true;
                        ids: string[];
                        skipped: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AiController_chat: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChatDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        model: string;
                        provider: string;
                        requestId?: string;
                        sources?: components["schemas"]["ChatSource"][];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ClientLabelsController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientLabelRecord"][];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ClientLabelsController_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateClientLabelDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientLabelRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ClientLabelsController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientLabelRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ClientLabelsController_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 已删除，无响应正文。 */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ClientLabelsController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateClientLabelDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientLabelRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatLogsController_list: {
        parameters: {
            query?: {
                clientId?: string;
                conversationId?: string;
                endpoint?: string;
                from?: string;
                page?: number;
                pagePath?: string;
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            assistantMessage: string;
                            callSource: string;
                            clientId?: string;
                            clientLabel?: components["schemas"]["ChatLogClientLabel"];
                            completionTokens?: number;
                            context?: components["schemas"]["ChatLogContext"];
                            conversationId?: string;
                            createdAt: string;
                            enableWebSearch: boolean;
                            endpoint: string;
                            id: string;
                            model?: string;
                            origin?: string;
                            promptTokens?: number;
                            provider?: string;
                            requestId?: string;
                            sources?: components["schemas"]["ChatLogSource"][];
                            thinking?: string;
                            totalTokens?: number;
                            updatedAt: string;
                            userAgent?: string;
                            userId?: string;
                            userMessage: string;
                        }[];
                        page: number;
                        pageSize: number;
                        total: number;
                        totalPages: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatLogsController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatLogRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AiController_createSummary: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SummaryDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        contentType: string;
                        difficulty: string;
                        generatedAt: string;
                        keyPoints: string[];
                        keywords: string[];
                        requestId?: string;
                        /** @constant */
                        source: "live";
                        summary: string;
                        techStack: string[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AiV1Controller_chat: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChatV1Dto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        conversationId?: string;
                        message: string;
                        model: string;
                        provider: string;
                        requestId?: string;
                        sources?: components["schemas"]["ChatSource"][];
                        thinking?: string;
                        usage?: {
                            completionTokens: number;
                            promptTokens: number;
                            totalTokens: number;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AiV1Controller_stream: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChatV1Dto"];
            };
        };
        responses: {
            /** @description SSE，data 为单个事件的 JSON。 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_getCapabilities: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        admin: boolean;
                        eduEditor: boolean;
                        eduReviewer: boolean;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                        /** @constant */
                        authMode: "jwt";
                        expiresIn: string;
                        tokenType: string;
                        user: {
                            id: string;
                            name: string;
                            roles: string[];
                            username: string;
                        };
                    } | {
                        accessToken: string;
                        /** @constant */
                        authMode: "jwt";
                        expiresIn: string;
                        /** @constant */
                        tokenType: "Bearer";
                        user: {
                            email: string;
                            id: string;
                            name: string;
                            /** @enum {string} */
                            provider: "local" | "github" | "google";
                            /** @enum {string} */
                            role: "viewer" | "editor" | "admin";
                            roles: ("viewer" | "editor" | "admin")[];
                            /** @constant */
                            tier: "user";
                            username?: string;
                        };
                    } | {
                        authMode: string;
                        user: {
                            id: string;
                            name: string;
                            role: string;
                            roles: string[];
                            tier: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_me: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        authenticated: boolean;
                        /** @enum {string} */
                        role: "anonymous" | "viewer" | "editor" | "admin";
                        /** @enum {string} */
                        source: "none" | "supabase" | "local" | "admin-session";
                        /** @enum {string} */
                        tier: "user" | "anon";
                        user: {
                            email?: string;
                            id: null | string;
                            name?: string;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            roles: ("anonymous" | "viewer" | "editor" | "admin")[];
                            /** @enum {string} */
                            tier: "user" | "anon";
                        } | {
                            id: null;
                            name: string;
                            role: string;
                            roles: string[];
                            tier: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_mode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        adminEmailsConfigured: boolean;
                        adminLoginConfigured: boolean;
                        /** @enum {string} */
                        authMode: "none" | "jwt" | "external";
                        localLoginEnabled: boolean;
                        note: string;
                        oauthConfigured: {
                            github: boolean;
                            google: boolean;
                        };
                        registrationOpen: boolean;
                        roles: string[];
                        supabaseJwtConfigured: boolean;
                        tiers: string[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OAuthController_callback: {
        parameters: {
            query: {
                code: string;
                state: string;
            };
            header?: never;
            path: {
                provider: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OAuth 跳转 */
            302: {
                headers: {
                    Location?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OAuthController_exchange: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                provider: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OAuthExchangeDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                        /** @constant */
                        authMode: "jwt";
                        expiresIn: string;
                        /** @constant */
                        tokenType: "Bearer";
                        user: {
                            email: string;
                            id: string;
                            name: string;
                            /** @enum {string} */
                            provider: "local" | "github" | "google";
                            /** @enum {string} */
                            role: "viewer" | "editor" | "admin";
                            roles: ("viewer" | "editor" | "admin")[];
                            /** @constant */
                            tier: "user";
                            username?: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OAuthController_start: {
        parameters: {
            query?: {
                next?: string;
            };
            header?: never;
            path: {
                provider: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OAuth 跳转 */
            302: {
                headers: {
                    Location?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OAuthController_claim: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClaimOAuthThreadsDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        claimedThreads: number;
                        threadIds: string[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OAuthController_providers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        apiBase: string;
                        authBase: string;
                        claimThreads: boolean;
                        providers: {
                            authorizePath: string;
                            enabled: boolean;
                            /** @enum {string} */
                            id: "github" | "google";
                            loginUrl: string;
                            name: string;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_publicConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        configured: boolean;
                        supabaseAnonKey: null | string;
                        supabaseUrl: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_adminCheck: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        ok: boolean;
                        /** @enum {string} */
                        role?: "anonymous" | "viewer" | "editor" | "admin";
                        /** @enum {string} */
                        tier?: "user" | "anon";
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_editorCheck: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        ok: boolean;
                        /** @enum {string} */
                        role?: "anonymous" | "viewer" | "editor" | "admin";
                        /** @enum {string} */
                        tier?: "user" | "anon";
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_session: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: null | string;
                        authenticated: boolean;
                        capabilities: {
                            admin: boolean;
                            eduEditor: boolean;
                            eduReviewer: boolean;
                        };
                        configured: boolean;
                        isAnonymous: boolean;
                        user: null | {
                            avatarUrl: null | string;
                            email: null | string;
                            id: string;
                            name: null | string;
                        };
                        userInfo: null | {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    AuthController_userinfo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        email: null | string;
                        name: null | string;
                        picture: null | string;
                        sub: string;
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_list: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatThreadRecord"][];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_create: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateChatThreadDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatThreadRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_get: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        messages: components["schemas"]["ThreadMessageRecord"][];
                        thread: components["schemas"]["ChatThreadRecord"];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_remove: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 已删除，无响应正文。 */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_appendMessage: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateThreadMessageDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: components["schemas"]["ThreadMessageRecord"];
                        sources?: components["schemas"]["ChatSource"][];
                        thinking?: string;
                        threadId: string;
                        usage?: {
                            completionTokens: number;
                            promptTokens: number;
                            totalTokens: number;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatThreadsController_streamMessage: {
        parameters: {
            query?: never;
            header?: {
                /** @description 匿名会话按客户端标识隔离。 */
                "x-client-id"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateThreadMessageDto"];
            };
        };
        responses: {
            /** @description SSE，data 为单个事件的 JSON。 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_list: {
        parameters: {
            query?: {
                after?: string;
                before?: string;
                limit?: number;
                order?: "asc" | "desc";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        chats: components["schemas"]["ChatRecord"][];
                        nextCursor: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateChatDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_get: {
        parameters: {
            query?: {
                after?: string;
                before?: string;
                limit?: number;
                order?: "asc" | "desc";
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        chat: components["schemas"]["ChatRecord"];
                        messages: components["schemas"]["ChatMessageRecord"][];
                        nextCursor: null | string;
                        prevCursor?: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 已删除，无响应正文。 */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateChatDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_messages: {
        parameters: {
            query?: {
                after?: string;
                before?: string;
                limit?: number;
                order?: "asc" | "desc";
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        messages: components["schemas"]["ChatMessageRecord"][];
                        nextCursor: null | string;
                        prevCursor?: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ChatController_streamMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateChatMessageDto"];
            };
        };
        responses: {
            /** @description SSE，data 为单个事件的 JSON。 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CommentsController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentRecord"][];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CommentsController_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCommentDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CommentsController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CommentsController_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 已删除，无响应正文。 */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CommentsController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCommentDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentRecord"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    SiteConfigController_getSiteConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        apiBase: string;
                        domains: components["schemas"]["SiteDomainsConfig"];
                        git: {
                            contentDir: string;
                            defaultBranch: string;
                            owner: string;
                            publishBranch: string;
                            repo: string;
                        };
                        limits: components["schemas"]["SiteLimitsConfig"];
                        oauth: components["schemas"]["SiteOAuthConfig"];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_catalog: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        books: {
                            grade: number;
                            id: string;
                            lessons: {
                                id: string;
                                skills: string[];
                                title: string;
                                unit: string;
                            }[];
                            /** @enum {string} */
                            semester: "a" | "b";
                            skills: {
                                [key: string]: string;
                            };
                            /** @enum {string} */
                            subject: "math" | "chinese" | "english";
                            title: string;
                        }[];
                        papers: {
                            createdAt: string;
                            id: string;
                            questions: {
                                alternatives?: string[][];
                                answer: string | string[];
                                bookId: string;
                                comment?: string;
                                difficulty: 1 | 2 | 3;
                                explanation: string;
                                id: string;
                                items?: string[];
                                labels?: string[];
                                lessonId: string;
                                options?: string[];
                                points: number;
                                prompt: string;
                                ranks?: {
                                    [key: string]: number;
                                };
                                skill: string;
                                source: string;
                                /** @enum {string} */
                                status: "disabled" | "draft" | "review" | "published" | "rejected";
                                /** @enum {string} */
                                type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                                version: number;
                            }[];
                            title: string;
                        }[];
                        questions: {
                            alternatives?: string[][];
                            answer: string | string[];
                            bookId: string;
                            comment?: string;
                            difficulty: 1 | 2 | 3;
                            explanation: string;
                            id: string;
                            items?: string[];
                            labels?: string[];
                            lessonId: string;
                            options?: string[];
                            points: number;
                            prompt: string;
                            ranks?: {
                                [key: string]: number;
                            };
                            skill: string;
                            source: string;
                            /** @enum {string} */
                            status: "disabled" | "draft" | "review" | "published" | "rejected";
                            /** @enum {string} */
                            type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                            version: number;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_history: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version: number;
                    }[];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_addBook: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    book: {
                        grade: number;
                        id: string;
                        lessons: {
                            id: string;
                            skills: string[];
                            title: string;
                            unit: string;
                        }[];
                        /** @enum {string} */
                        semester: "a" | "b";
                        skills: {
                            [key: string]: string;
                        };
                        /** @enum {string} */
                        subject: "math" | "chinese" | "english";
                        title: string;
                    };
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        grade: number;
                        id: string;
                        lessons: {
                            id: string;
                            skills: string[];
                            title: string;
                            unit: string;
                        }[];
                        /** @enum {string} */
                        semester: "a" | "b";
                        skills: {
                            [key: string]: string;
                        };
                        /** @enum {string} */
                        subject: "math" | "chinese" | "english";
                        title: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_compose: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    questionIds: string[];
                    title: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        createdAt: string;
                        id: string;
                        questions: {
                            alternatives?: string[][];
                            answer: string | string[];
                            bookId: string;
                            comment?: string;
                            difficulty: 1 | 2 | 3;
                            explanation: string;
                            id: string;
                            items?: string[];
                            labels?: string[];
                            lessonId: string;
                            options?: string[];
                            points: number;
                            prompt: string;
                            ranks?: {
                                [key: string]: number;
                            };
                            skill: string;
                            source: string;
                            /** @enum {string} */
                            status: "disabled" | "draft" | "review" | "published" | "rejected";
                            /** @enum {string} */
                            type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                            version: number;
                        }[];
                        title: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_question: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    question: {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id?: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status?: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version?: number;
                    };
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    CatalogController_review: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "submit" | "publish" | "reject" | "disable" | "restore";
                    comment?: string;
                    id: string;
                    restoreVersion?: number;
                    version: number;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_family: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        assignments: {
                            answers: (null | string | string[])[];
                            childId: string;
                            cursor: number;
                            id: string;
                            paperId: string;
                            /** @enum {string} */
                            phase: "draft" | "pending" | "submitted";
                            questions: {
                                alternatives?: string[][];
                                answer: string | string[];
                                bookId: string;
                                comment?: string;
                                difficulty: 1 | 2 | 3;
                                explanation: string;
                                id: string;
                                items?: string[];
                                labels?: string[];
                                lessonId: string;
                                options?: string[];
                                points: number;
                                prompt: string;
                                ranks?: {
                                    [key: string]: number;
                                };
                                skill: string;
                                source: string;
                                /** @enum {string} */
                                status: "disabled" | "draft" | "review" | "published" | "rejected";
                                /** @enum {string} */
                                type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                                version: number;
                            }[] | {
                                bookId: string;
                                difficulty: 1 | 2 | 3;
                                fields: number;
                                id: string;
                                items?: string[];
                                labels?: string[];
                                lessonId: string;
                                options?: string[];
                                points: number;
                                prompt: string;
                                skill: string;
                                /** @enum {string} */
                                type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                                version: number;
                            }[];
                            results: ("correct" | "wrong" | "pending" | "skipped")[];
                            revision: number;
                            title: string;
                            updatedAt: string;
                        }[];
                        child: {
                            goal: string;
                            id: string;
                            name: string;
                        };
                        /** @constant */
                        mode: "child";
                    } | {
                        assignments: {
                            answers: (null | string | string[])[];
                            childId: string;
                            cursor: number;
                            id: string;
                            paperId: string;
                            /** @enum {string} */
                            phase: "draft" | "pending" | "submitted";
                            results: ("correct" | "wrong" | "pending" | "skipped")[];
                            revision: number;
                            updatedAt: string;
                        }[];
                        books: {
                            grade: number;
                            id: string;
                            lessons: {
                                id: string;
                                skills: string[];
                                title: string;
                                unit: string;
                            }[];
                            /** @enum {string} */
                            semester: "a" | "b";
                            skills: {
                                [key: string]: string;
                            };
                            /** @enum {string} */
                            subject: "math" | "chinese" | "english";
                            title: string;
                        }[];
                        children: {
                            goal: string;
                            id: string;
                            name: string;
                        }[];
                        familyId: string;
                        members: {
                            id: string;
                            name: string;
                            owner: boolean;
                            self: boolean;
                        }[];
                        /** @constant */
                        mode: "parent";
                        owner: boolean;
                        papers: {
                            createdAt: string;
                            id: string;
                            questions: {
                                alternatives?: string[][];
                                answer: string | string[];
                                bookId: string;
                                comment?: string;
                                difficulty: 1 | 2 | 3;
                                explanation: string;
                                id: string;
                                items?: string[];
                                labels?: string[];
                                lessonId: string;
                                options?: string[];
                                points: number;
                                prompt: string;
                                ranks?: {
                                    [key: string]: number;
                                };
                                skill: string;
                                source: string;
                                /** @enum {string} */
                                status: "disabled" | "draft" | "review" | "published" | "rejected";
                                /** @enum {string} */
                                type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                                version: number;
                            }[];
                            title: string;
                        }[];
                        privateQuestions: {
                            alternatives?: string[][];
                            answer: string | string[];
                            bookId: string;
                            comment?: string;
                            difficulty: 1 | 2 | 3;
                            explanation: string;
                            id: string;
                            items?: string[];
                            labels?: string[];
                            lessonId: string;
                            options?: string[];
                            points: number;
                            prompt: string;
                            ranks?: {
                                [key: string]: number;
                            };
                            skill: string;
                            source: string;
                            /** @enum {string} */
                            status: "disabled" | "draft" | "review" | "published" | "rejected";
                            /** @enum {string} */
                            type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                            version: number;
                        }[];
                        published: {
                            alternatives?: string[][];
                            answer: string | string[];
                            bookId: string;
                            comment?: string;
                            difficulty: 1 | 2 | 3;
                            explanation: string;
                            id: string;
                            items?: string[];
                            labels?: string[];
                            lessonId: string;
                            options?: string[];
                            points: number;
                            prompt: string;
                            ranks?: {
                                [key: string]: number;
                            };
                            skill: string;
                            source: string;
                            /** @enum {string} */
                            status: "disabled" | "draft" | "review" | "published" | "rejected";
                            /** @enum {string} */
                            type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                            version: number;
                        }[];
                    } | {
                        /** @constant */
                        mode: "unregistered";
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_assign: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    childId: string;
                    id: string;
                    paperId: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        answers: (null | string | string[])[];
                        childId: string;
                        cursor: number;
                        id: string;
                        paperId: string;
                        /** @enum {string} */
                        phase: "draft" | "pending" | "submitted";
                        results: ("correct" | "wrong" | "pending" | "skipped")[];
                        revision: number;
                        updatedAt: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_createChild: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    goal?: string;
                    name: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        goal: string;
                        id: string;
                        name: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_changeHomework: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @constant */
                    action: "draft";
                    childId: string;
                    date: string;
                    draft: {
                        reminders: {
                            id: string;
                            text: string;
                        }[];
                        source: string;
                        tasks: {
                            detail: string;
                            file?: {
                                name: string;
                                preview: string;
                                sha256: string;
                            };
                            id: string;
                            optional: boolean;
                            requiresSubmit: boolean;
                            subject: string;
                            title: string;
                        }[];
                        title: string;
                    };
                    revision: number;
                } | {
                    /** @constant */
                    action: "restore";
                    childId: string;
                    date: string;
                    revision: number;
                    version: number;
                } | {
                    /** @enum {string} */
                    action: "publish" | "discard";
                    childId: string;
                    date: string;
                    revision: number;
                } | {
                    /** @enum {string} */
                    action: "check" | "reminder" | "receipt";
                    childId: string;
                    date: string;
                    done: boolean;
                    id: string;
                    revision: number;
                } | {
                    /** @enum {string} */
                    action: "reject" | "request" | "printed" | "retry";
                    childId: string;
                    date: string;
                    id: string;
                    revision: number;
                } | {
                    /** @constant */
                    action: "approve";
                    childId: string;
                    date: string;
                    deviceVersion: string;
                    id: string;
                    revision: number;
                } | {
                    /** @constant */
                    action: "cancel";
                    childId: string;
                    date: string;
                    id: string;
                    /** @constant */
                    mode: "child";
                    revision: number;
                } | {
                    /** @constant */
                    action: "cancel";
                    childId: string;
                    date: string;
                    deviceVersion: string;
                    id: string;
                    /** @constant */
                    mode: "parent";
                    revision: number;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        date: string;
                        draft?: null | {
                            reminders: {
                                id: string;
                                text: string;
                            }[];
                            source: string;
                            tasks: {
                                detail: string;
                                file?: {
                                    name: string;
                                    preview: string;
                                    sha256: string;
                                };
                                id: string;
                                optional: boolean;
                                requiresSubmit: boolean;
                                subject: string;
                                title: string;
                            }[];
                            title: string;
                        };
                        reminders?: {
                            done: boolean;
                            id: string;
                            text: string;
                        }[];
                        revision: number;
                        source?: string;
                        tasks: ({
                            detail: string;
                            done: boolean;
                            file?: {
                                name: string;
                                preview: string;
                                sha256: string;
                            };
                            id: string;
                            needsReview: boolean;
                            optional: boolean;
                            /** @enum {string} */
                            print: "unknown" | "none" | "rejected" | "printed" | "waiting" | "queued" | "claimed";
                            recheck: boolean;
                            requiresSubmit: boolean;
                            subject: string;
                            submitted: boolean;
                            title: string;
                        } | {
                            detail: string;
                            done: boolean;
                            file?: {
                                name: string;
                            };
                            id: string;
                            needsReview: boolean;
                            optional: boolean;
                            /** @enum {string} */
                            print: "unknown" | "none" | "rejected" | "printed" | "waiting" | "queued" | "claimed";
                            requiresSubmit: boolean;
                            subject: string;
                            title: string;
                        })[];
                        title: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_homework: {
        parameters: {
            query?: {
                before?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        boards: {
                            date: string;
                            draft?: null | {
                                reminders: {
                                    id: string;
                                    text: string;
                                }[];
                                source: string;
                                tasks: {
                                    detail: string;
                                    file?: {
                                        name: string;
                                        preview: string;
                                        sha256: string;
                                    };
                                    id: string;
                                    optional: boolean;
                                    requiresSubmit: boolean;
                                    subject: string;
                                    title: string;
                                }[];
                                title: string;
                            };
                            reminders?: {
                                done: boolean;
                                id: string;
                                text: string;
                            }[];
                            revision: number;
                            source?: string;
                            tasks: ({
                                detail: string;
                                done: boolean;
                                file?: {
                                    name: string;
                                    preview: string;
                                    sha256: string;
                                };
                                id: string;
                                needsReview: boolean;
                                optional: boolean;
                                /** @enum {string} */
                                print: "unknown" | "none" | "rejected" | "printed" | "waiting" | "queued" | "claimed";
                                recheck: boolean;
                                requiresSubmit: boolean;
                                subject: string;
                                submitted: boolean;
                                title: string;
                            } | {
                                detail: string;
                                done: boolean;
                                file?: {
                                    name: string;
                                };
                                id: string;
                                needsReview: boolean;
                                optional: boolean;
                                /** @enum {string} */
                                print: "unknown" | "none" | "rejected" | "printed" | "waiting" | "queued" | "claimed";
                                requiresSubmit: boolean;
                                subject: string;
                                title: string;
                            })[];
                            title: string;
                        }[];
                        childId: string;
                        device?: null | {
                            lastSeenAt: null | string;
                            name: string;
                            pairedAt: string;
                            version: string;
                        };
                        /** @enum {string} */
                        mode: "child" | "parent";
                        nextBefore: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_homeworkHistory: {
        parameters: {
            query?: {
                before?: string;
            };
            header?: never;
            path: {
                date: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        childId: string;
                        date: string;
                        nextBefore: null | number;
                        versions: {
                            draft: {
                                reminders: {
                                    id: string;
                                    text: string;
                                }[];
                                source: string;
                                tasks: {
                                    detail: string;
                                    file?: {
                                        name: string;
                                        preview: string;
                                        sha256: string;
                                    };
                                    id: string;
                                    optional: boolean;
                                    requiresSubmit: boolean;
                                    subject: string;
                                    title: string;
                                }[];
                                title: string;
                            };
                            publishedAt: null | string;
                            revision: number;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_homeworkDevice: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @constant */
                    action: "pair";
                    childId: string;
                    deviceVersion: null | string;
                    name: string;
                } | {
                    /** @constant */
                    action: "revoke";
                    childId: string;
                    deviceVersion: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deviceVersion: null | string;
                        token: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HomeworkMacController_claim: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        job: null | {
                            id: string;
                            name: string;
                            sha256: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HomeworkMacController_importDraft: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    date: string;
                    draft: {
                        reminders: {
                            id: string;
                            text: string;
                        }[];
                        source: string;
                        tasks: {
                            detail: string;
                            file?: {
                                name: string;
                                preview: string;
                                sha256: string;
                            };
                            id: string;
                            optional: boolean;
                            requiresSubmit: boolean;
                            subject: string;
                            title: string;
                        }[];
                        title: string;
                    };
                    revision?: number;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        revision: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HomeworkMacController_draft: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                date: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        childId: string;
                        draft: null | {
                            reminders: {
                                id: string;
                                text: string;
                            }[];
                            source: string;
                            tasks: {
                                detail: string;
                                file?: {
                                    name: string;
                                    preview: string;
                                    sha256: string;
                                };
                                id: string;
                                optional: boolean;
                                requiresSubmit: boolean;
                                subject: string;
                                title: string;
                            }[];
                            title: string;
                        };
                        revision: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HomeworkMacController_result: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    id: string;
                    /** @enum {string} */
                    status: "unknown" | "printed";
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        ok: true;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HomeworkMacController_validate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    id: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        ok: true;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_mark: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    correct: boolean;
                    id: string;
                    index: number;
                    revision: number;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        answers: (null | string | string[])[];
                        childId: string;
                        cursor: number;
                        id: string;
                        paperId: string;
                        /** @enum {string} */
                        phase: "draft" | "pending" | "submitted";
                        results: ("correct" | "wrong" | "pending" | "skipped")[];
                        revision: number;
                        updatedAt: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_removeMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        ok: boolean;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_membership: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "join" | "create" | "invite" | "learn" | "unlock";
                    child?: string;
                    code?: string;
                    name?: string;
                    pin?: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        ok: boolean;
                    } | {
                        inviteCode: string;
                        ok: boolean;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_compose: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    questionIds: string[];
                    title: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        createdAt: string;
                        id: string;
                        questions: {
                            alternatives?: string[][];
                            answer: string | string[];
                            bookId: string;
                            comment?: string;
                            difficulty: 1 | 2 | 3;
                            explanation: string;
                            id: string;
                            items?: string[];
                            labels?: string[];
                            lessonId: string;
                            options?: string[];
                            points: number;
                            prompt: string;
                            ranks?: {
                                [key: string]: number;
                            };
                            skill: string;
                            source: string;
                            /** @enum {string} */
                            status: "disabled" | "draft" | "review" | "published" | "rejected";
                            /** @enum {string} */
                            type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                            version: number;
                        }[];
                        title: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_saveProgress: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    childId: string;
                    /** @enum {string} */
                    kind: "attempt" | "paper" | "question" | "favorite" | "words" | "pages" | "progress";
                    payload: {
                        [key: string]: unknown;
                    };
                    revision: number;
                    sourceId: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        revision: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_listProgress: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        childId: string;
                        kind: string;
                        payload: {
                            [key: string]: unknown;
                        };
                        revision: number;
                        sourceId: string;
                        updatedAt: string;
                    }[];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_saveQuestion: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    question: {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id?: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status?: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version?: number;
                    };
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        alternatives?: string[][];
                        answer: string | string[];
                        bookId: string;
                        comment?: string;
                        difficulty: 1 | 2 | 3;
                        explanation: string;
                        id: string;
                        items?: string[];
                        labels?: string[];
                        lessonId: string;
                        options?: string[];
                        points: number;
                        prompt: string;
                        ranks?: {
                            [key: string]: number;
                        };
                        skill: string;
                        source: string;
                        /** @enum {string} */
                        status: "disabled" | "draft" | "review" | "published" | "rejected";
                        /** @enum {string} */
                        type: "sort" | "fill" | "manual" | "choice" | "group" | "pair";
                        version: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    FamilyController_saveRun: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    answers: (null | string | string[])[];
                    cursor: number;
                    id: string;
                    revision: number;
                    submit: boolean;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        answers: (null | string | string[])[];
                        childId: string;
                        cursor: number;
                        id: string;
                        paperId: string;
                        /** @enum {string} */
                        phase: "draft" | "pending" | "submitted";
                        results: ("correct" | "wrong" | "pending" | "skipped")[];
                        revision: number;
                        updatedAt: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    HealthController_getHealth: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        aiModel: string;
                        /** @enum {string} */
                        aiProvider: "mock" | "openai" | "custom";
                        appName: string;
                        appVersion: string;
                        /** @enum {string} */
                        authMode: "none" | "jwt" | "external";
                        /** @enum {string} */
                        dataMode: "none" | "memory" | "file" | "mongo" | "postgres" | "redis" | "supabase";
                        /** @enum {string} */
                        fileMode: "memory" | "local" | "vercel-blob" | "s3";
                        ok: boolean;
                        /** @enum {string} */
                        runtimeTarget: "node" | "vercel";
                        timestamp: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    LifeController_change: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @constant */
                    action: "add";
                    assigned: boolean;
                    /** @enum {string} */
                    category: "采购" | "家务" | "携带" | "学校" | "其他";
                    childId: string;
                    date: string;
                    id: string;
                    /** @enum {string} */
                    repeat: "once" | "daily" | "weekly";
                    text: string;
                } | {
                    /** @constant */
                    action: "check";
                    childId: string;
                    done: boolean;
                    id: string;
                    /** @enum {string} */
                    mode: "child" | "parent";
                    revision: number;
                } | {
                    /** @constant */
                    action: "archive";
                    childId: string;
                    id: string;
                    revision: number;
                } | {
                    /** @constant */
                    action: "command";
                    childId: string;
                    deviceVersion: string;
                    id: string;
                    /** @enum {string} */
                    operation: "restore" | "homepod-connect";
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        childId: string;
                        commands?: {
                            /** @enum {string} */
                            action: "restore" | "homepod-connect";
                            createdAt: string;
                            id: string;
                            /** @enum {string} */
                            status: "unknown" | "queued" | "claimed" | "succeeded" | "failed" | "expired";
                        }[];
                        deviceVersion?: null | string;
                        items: {
                            assigned: boolean;
                            /** @enum {string} */
                            category: "采购" | "家务" | "携带" | "学校" | "其他";
                            date: string;
                            done: boolean;
                            id: string;
                            /** @enum {string} */
                            repeat: "once" | "daily" | "weekly";
                            revision: number;
                            text: string;
                        }[];
                        /** @enum {string} */
                        mode: "child" | "parent";
                        reports?: {
                            activeMinutes: null | number;
                            allowActions: boolean;
                            date: string;
                            /** @enum {string} */
                            display: "on" | "off" | "unknown";
                            /** @enum {string} */
                            homepod: "unknown" | "connected" | "disconnected";
                            receivedAt: string;
                            switches: null | number;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    LifeController_overview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        childId: string;
                        commands?: {
                            /** @enum {string} */
                            action: "restore" | "homepod-connect";
                            createdAt: string;
                            id: string;
                            /** @enum {string} */
                            status: "unknown" | "queued" | "claimed" | "succeeded" | "failed" | "expired";
                        }[];
                        deviceVersion?: null | string;
                        items: {
                            assigned: boolean;
                            /** @enum {string} */
                            category: "采购" | "家务" | "携带" | "学校" | "其他";
                            date: string;
                            done: boolean;
                            id: string;
                            /** @enum {string} */
                            repeat: "once" | "daily" | "weekly";
                            revision: number;
                            text: string;
                        }[];
                        /** @enum {string} */
                        mode: "child" | "parent";
                        reports?: {
                            activeMinutes: null | number;
                            allowActions: boolean;
                            date: string;
                            /** @enum {string} */
                            display: "on" | "off" | "unknown";
                            /** @enum {string} */
                            homepod: "unknown" | "connected" | "disconnected";
                            receivedAt: string;
                            switches: null | number;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    LifeController_report: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    activeMinutes: null | number;
                    allowActions: boolean;
                    childId: string;
                    date: string;
                    /** @enum {string} */
                    display: "on" | "off" | "unknown";
                    /** @enum {string} */
                    homepod: "unknown" | "connected" | "disconnected";
                    result?: {
                        id: string;
                        ok: null | false | true;
                    };
                    switches: null | number;
                } | {
                    childId: string;
                    result: {
                        id: string;
                        ok: null | false | true;
                    };
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        command: null | {
                            /** @enum {string} */
                            action: "restore" | "homepod-connect";
                            id: string;
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_open: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        body: {
                            [key: string]: unknown;
                        };
                        id: string;
                        /** @enum {string} */
                        kind: "folder" | "note";
                        parent_id: null | string;
                        revision: string;
                        space_id: string;
                        /** @enum {string} */
                        state: "archive" | "open" | "trash";
                        title: string;
                        updated_at: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_updatePreference: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotePreferenceDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        favorite: boolean;
                        note_id: string;
                        visited_at: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_history: {
        parameters: {
            query?: {
                offset?: string;
                search?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        author_id: null | string;
                        base_revision: null | string;
                        conflict: boolean;
                        created_at: string;
                        id: string;
                        title: string;
                    }[];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_readVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                revisionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        author_id: null | string;
                        base_revision: null | string;
                        body: {
                            [key: string]: unknown;
                        };
                        conflict: boolean;
                        created_at: string;
                        id: string;
                        title: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_home: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        members: {
                            email: string;
                            id: string;
                            /** @enum {string} */
                            role: "viewer" | "editor";
                            space_id: string;
                            user_id: null | string;
                        }[];
                        name?: string;
                        spaces: {
                            id: string;
                            /** @enum {string} */
                            kind: "personal" | "team";
                            name: string;
                            owner_id: string;
                        }[];
                        userId: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_changeRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangeNoteRoleDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        email: string;
                        id: string;
                        /** @enum {string} */
                        role: "viewer" | "editor";
                        space_id: string;
                        user_id: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_accept: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        spaceId: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_createSpace: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateNoteSpaceDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        /** @enum {string} */
                        kind: "personal" | "team";
                        name: string;
                        owner_id: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_list: {
        parameters: {
            query?: {
                offset?: string;
                search?: string;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        preferences: {
                            favorite: boolean;
                            note_id: string;
                            visited_at: string;
                        }[];
                        rows: {
                            id: string;
                            /** @enum {string} */
                            kind: "folder" | "note";
                            parent_id: null | string;
                            revision: string;
                            space_id: string;
                            /** @enum {string} */
                            state: "archive" | "open" | "trash";
                            title: string;
                            updated_at: string;
                        }[];
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_save: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WriteNoteDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        conflict: boolean;
                        revision: string;
                        saved: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_image: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_readImage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: string;
                        mediaType: string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    NotesController_invite: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InviteNoteMemberDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        email: string;
                        id: string;
                        /** @enum {string} */
                        role: "viewer" | "editor";
                        space_id: string;
                        user_id: null | string;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OpenAiCompatibleController_createChatCompletion: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OpenAiChatCompletionRequest"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    ProxyController_forward: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                provider: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProxyRequestDto"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: unknown;
                        ok: boolean;
                        provider: string;
                        status: number;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UploadController_upload: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StoredFile"];
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UploadController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 文件 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": string;
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_getUserInfo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        email?: string;
                        id: string;
                        isAnonymous: boolean;
                        name?: string;
                        profile: null | {
                            avatar_url: null | string;
                            created_at?: string;
                            display_name: null | string;
                            id: string;
                            preferences: null | {
                                [key: string]: unknown;
                            };
                            updated_at?: string;
                        };
                        /** @enum {string} */
                        role: "anonymous" | "viewer" | "editor" | "admin";
                        settings: {
                            allowedModels: string[];
                            chat: {
                                defaultModel: string;
                                defaultPrompt: string;
                                skills: {
                                    content: string;
                                    enabled: boolean;
                                    id: string;
                                    name: string;
                                }[];
                            };
                            defaults: {
                                chat: {
                                    defaultModel: string;
                                    defaultPrompt: string;
                                    skills: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language: string;
                                /** @enum {string} */
                                theme: "system" | "light" | "dark";
                            };
                            language: string;
                            overrides: {
                                chat?: {
                                    defaultModel?: string;
                                    defaultPrompt?: string;
                                    skills?: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language?: string;
                                /** @enum {string} */
                                theme?: "system" | "light" | "dark";
                            };
                            preferences: {
                                [key: string]: unknown;
                            };
                            /** @enum {string} */
                            theme: "system" | "light" | "dark";
                        };
                        /** @enum {string} */
                        tier: "user" | "anon";
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_me: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        email?: string;
                        id: string;
                        isAnonymous: boolean;
                        name?: string;
                        profile: null | {
                            avatar_url: null | string;
                            created_at?: string;
                            display_name: null | string;
                            id: string;
                            preferences: null | {
                                [key: string]: unknown;
                            };
                            updated_at?: string;
                        };
                        /** @enum {string} */
                        role: "anonymous" | "viewer" | "editor" | "admin";
                        settings: {
                            allowedModels: string[];
                            chat: {
                                defaultModel: string;
                                defaultPrompt: string;
                                skills: {
                                    content: string;
                                    enabled: boolean;
                                    id: string;
                                    name: string;
                                }[];
                            };
                            defaults: {
                                chat: {
                                    defaultModel: string;
                                    defaultPrompt: string;
                                    skills: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language: string;
                                /** @enum {string} */
                                theme: "system" | "light" | "dark";
                            };
                            language: string;
                            overrides: {
                                chat?: {
                                    defaultModel?: string;
                                    defaultPrompt?: string;
                                    skills?: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language?: string;
                                /** @enum {string} */
                                theme?: "system" | "light" | "dark";
                            };
                            preferences: {
                                [key: string]: unknown;
                            };
                            /** @enum {string} */
                            theme: "system" | "light" | "dark";
                        };
                        /** @enum {string} */
                        tier: "user" | "anon";
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_getProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        profile: null | {
                            avatar_url: null | string;
                            created_at?: string;
                            display_name: null | string;
                            id: string;
                            preferences: null | {
                                [key: string]: unknown;
                            };
                            updated_at?: string;
                        };
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_updateProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateUserProfileDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        profile: {
                            avatar_url: null | string;
                            created_at?: string;
                            display_name: null | string;
                            id: string;
                            preferences: null | {
                                [key: string]: unknown;
                            };
                            updated_at?: string;
                        };
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_getSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        allowedModels: string[];
                        defaults: {
                            chat: {
                                defaultModel: string;
                                defaultPrompt: string;
                                skills: {
                                    content: string;
                                    enabled: boolean;
                                    id: string;
                                    name: string;
                                }[];
                            };
                            language: string;
                            /** @enum {string} */
                            theme: "system" | "light" | "dark";
                        };
                        effective: {
                            chat: {
                                defaultModel: string;
                                defaultPrompt: string;
                                skills: {
                                    content: string;
                                    enabled: boolean;
                                    id: string;
                                    name: string;
                                }[];
                            };
                            language: string;
                            /** @enum {string} */
                            theme: "system" | "light" | "dark";
                        };
                        language: string;
                        overrides: {
                            chat?: {
                                defaultModel?: string;
                                defaultPrompt?: string;
                                skills?: {
                                    content: string;
                                    enabled: boolean;
                                    id: string;
                                    name: string;
                                }[];
                            };
                            language?: string;
                            /** @enum {string} */
                            theme?: "system" | "light" | "dark";
                        };
                        preferences: {
                            [key: string]: unknown;
                        };
                        schemaVersion: number;
                        /** @enum {string} */
                        theme: "system" | "light" | "dark";
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    UserController_updateSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateUserSettingsDto"];
            };
        };
        responses: {
            /** @description 成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        settings: {
                            allowedModels: string[];
                            defaults: {
                                chat: {
                                    defaultModel: string;
                                    defaultPrompt: string;
                                    skills: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language: string;
                                /** @enum {string} */
                                theme: "system" | "light" | "dark";
                            };
                            effective: {
                                chat: {
                                    defaultModel: string;
                                    defaultPrompt: string;
                                    skills: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language: string;
                                /** @enum {string} */
                                theme: "system" | "light" | "dark";
                            };
                            language: string;
                            overrides: {
                                chat?: {
                                    defaultModel?: string;
                                    defaultPrompt?: string;
                                    skills?: {
                                        content: string;
                                        enabled: boolean;
                                        id: string;
                                        name: string;
                                    }[];
                                };
                                language?: string;
                                /** @enum {string} */
                                theme?: "system" | "light" | "dark";
                            };
                            preferences: {
                                [key: string]: unknown;
                            };
                            schemaVersion: number;
                            /** @enum {string} */
                            theme: "system" | "light" | "dark";
                        };
                        userInfo: {
                            accountLabel: string;
                            avatarUrl: null | string;
                            displayName: string;
                            email: null | string;
                            id: string;
                            isAnonymous: boolean;
                            /** @enum {string} */
                            role: "anonymous" | "viewer" | "editor" | "admin";
                            /** @enum {string} */
                            source: "auth" | "profile" | "fallback";
                            /** @enum {string} */
                            tier: "user" | "anon";
                        };
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
    OpenAiCompatibleController_createChatCompletion_v1: {
        parameters: {
            query?: never;
            header: {
                /** @description 来源需匹配服务端允许的前缀。 */
                "x-call-source": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OpenAiChatCompletionRequest"];
            };
        };
        responses: {
            /** @description 成功 */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HttpError"];
                };
            };
        };
    };
}
