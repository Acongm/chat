import { defineConfig, devices } from '@playwright/test';

const api = 'http://127.0.0.1:3100/api';
const MOCK_SUPABASE_URL = 'http://mock-supabase.test';
const MOCK_ANON_KEY = 'mock-anon-key';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 60_000,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:3200',
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm --filter web dev',
    url: 'http://127.0.0.1:3200',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_AUTH_LOCAL: '1',
      AUTH_SESSION_URL: api + '/auth/session',
      AI_CHATS_UPSTREAM_URL: api + '/chats',
      USER_API_UPSTREAM_URL: api + '/user',
      AI_CHAT_UPSTREAM_URL: api + '/ai/v1/chat/stream',
      NEXT_PUBLIC_SITE_URL: 'http://127.0.0.1:3200',
      NEXT_PUBLIC_SUPABASE_URL: process.env.L5_SUPABASE_URL || MOCK_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.L5_SUPABASE_KEY || MOCK_ANON_KEY,
      NEXT_PUBLIC_AUTH_URL: 'https://auth.acongm.com',
      NEXT_PUBLIC_SUMMARIES_URL: 'http://127.0.0.1:3200/summaries-v1.json',
    },
  },
});
