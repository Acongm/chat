import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { loadChatConfig } from './lib/chat-config';

// 只把浏览器鉴权所需的公开配置带入远端。未配置时 auth-client 会按域名获取。
const publicEnv = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'NEXT_PUBLIC_AUTH_URL',
  'NEXT_PUBLIC_AUTH_LOCAL',
  'NEXT_PUBLIC_AUTH_COOKIE_DOMAIN',
  'SITE_DOMAIN_AUTH',
  'NEXT_PUBLIC_ASSISTANT_BASE_URL',
];

const buildStyles = async () => {
  const from = resolve('mf/workspace.css');
  const { root } = await postcss([tailwind({ optimize: false })]).process(
    readFileSync(from, 'utf8'), { from },
  );
  // 只约束联邦产物。保留嵌套规则、关键帧与 Tailwind 层级，独立站沿用原入口。
  root.walkRules((rule) => {
    if (rule.parent?.type === 'rule' ||
        (rule.parent?.type === 'atrule' && rule.parent.name.endsWith('keyframes'))) return;
    rule.selectors = rule.selectors.map((selector) => {
      if (selector === '[data-ac-chat]') return selector;
      if (/^(?:html|body|:root|:host)\b/.test(selector)) {
        return selector.replace(/^(?:html|body|:root|:host)\b/, '.chat-surface');
      }
      return ':where([data-ac-chat]) ' + selector;
    });
  });
  return root.toString();
};

export default defineConfig(async () => {
  const config = loadChatConfig();
  return {
    source: {
      entry: {},
      define: {
        ...Object.fromEntries(publicEnv.map((key) => [
          'process.env.' + key, JSON.stringify(process.env[key]) ?? 'undefined',
        ])),
        __CHAT_CSS__: JSON.stringify(await buildStyles()),
        __CHAT_CONFIG__: JSON.stringify({
          isolation: config.isolation,
          summariesUrl: config.kb.summariesUrl,
          chat: config.chat,
        }),
      },
    },
    output: {
      assetPrefix: 'auto',
      distPath: { root: 'public/mf' },
    },
    server: {
      publicDir: false,
      cors: { origin: ['https://acongm.com', 'https://doc.acongm.com'] },
    },
    tools: { htmlPlugin: false },
    plugins: [
      pluginReact(),
      pluginModuleFederation({
        name: 'chat',
        filename: 'remote.js',
        manifest: true,
        dts: false,
        exposes: { './Module': './mf/Module.tsx' },
        // Chat 用自己的 React 19 和 assistant-ui，宿主只传 DOM 容器和桥。
        shared: {},
      }),
    ],
  };
});
