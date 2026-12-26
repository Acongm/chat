'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ChatModelId } from '@acongm-peng/chat-sdk';
import type { DocChatContext } from '../types';

type ModelPreferenceOptions = {
  enabled: boolean;
  /** 项目切回前台时重新读取账号偏好，抽屉开关不必重复请求。 */
  active?: boolean;
  userId?: string | null;
  accessToken?: string | null;
  baseUrl?: string;
  getUserSettings: (options: { accessToken: string; baseUrl?: string }) => Promise<{
    chat?: { defaultModel: string };
  }>;
};

/**
 * __CUSTOM__TAG__
 * @purpose 同一身份在当前项目激活期间复用设置请求，首次打开文档抽屉才读取。
 * @reason 选择器使用公开模型 ID，旧配置 deepseek-v4-flash 也显示 Flash。
 * 未手选的持久会话由服务端决定实际模型，首发无需等待配置或写回偏好。
 */
export const useChatModelPreference = ({
  enabled, active = true, userId, accessToken, baseUrl, getUserSettings,
}: ModelPreferenceOptions): Pick<DocChatContext, 'defaultModel' | 'useServerModel'> => {
  const load = useMemo(() => {
    if (!active || !userId || !accessToken) return;
    let request: ReturnType<typeof getUserSettings> | undefined;
    return () => request ??= getUserSettings({ accessToken, baseUrl }).catch((error: unknown) => {
      request = undefined;
      throw error;
    });
  }, [active, userId, accessToken, baseUrl, getUserSettings]);

  const [preference, setPreference] = useState<{ userId: string; model: ChatModelId }>();
  useEffect(() => {
    if (!enabled || !load || !userId) return;
    let cancelled = false;
    void load().then(({ chat }) => {
      if (cancelled) return;
      const model = chat?.defaultModel === 'deepseek-v4-pro' ? 'deepseek-v4-pro' : 'deepseek-flash';
      setPreference({ userId, model });
    }, () => {
      // 偏好读取失败不阻断首发，保留当前账号最后一次成功的选择器显示。
    });
    return () => { cancelled = true; };
  }, [enabled, load, userId]);

  const defaultModel = preference && preference.userId === userId ? preference.model : 'deepseek-flash';
  return useMemo(() => ({ defaultModel, useServerModel: true }), [defaultModel]);
};
