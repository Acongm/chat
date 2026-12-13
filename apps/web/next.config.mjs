/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  transpilePackages: [
    '@acongm-peng/chat-ui',
    '@acongm-peng/ui-theme',
    '@acongm-peng/kb-types',
    '@acongm-peng/kb-catalog',
    '@acongm-peng/agent-session-sdk',
    '@acongm-peng/assistant-ui-theme',
    '@acongm-peng/auth-client',
    '@acongm-peng/config',
  ],
};

export default config;
