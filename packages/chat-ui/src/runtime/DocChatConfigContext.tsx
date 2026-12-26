'use client';

import { createContext, useContext } from 'react';
import type { ChatModelId } from '@acongm-peng/chat-sdk';

const DocChatConfigContext = createContext<{
  model: ChatModelId;
  onModelChange: (model: ChatModelId) => void;
} | null>(null);

export const DocChatConfigProvider = DocChatConfigContext.Provider;
export const useDocChatConfig = () => useContext(DocChatConfigContext);
