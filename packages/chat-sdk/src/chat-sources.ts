import type { ChatSource } from '@acongm-peng/kb-types';

/** 只保留可展示的联网检索来源，忽略用户选中的知识上下文和检索片段。 */
export function normalizeChatSources(input: unknown): ChatSource[] {
  if (!Array.isArray(input)) return [];
  const sources = new Map<string, ChatSource>();
  const entries: unknown[] = input;
  for (const item of entries) {
    if (!item || typeof item !== 'object' || !('title' in item) || !('url' in item)) continue;
    const { title, url } = item;
    if (typeof title !== 'string' || !title.trim() || typeof url !== 'string') continue;
    if (!/^https?:\/\//i.test(url.trim())) continue;
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      continue;
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') continue;
    if (parsed.username || parsed.password || sources.has(parsed.href)) continue;
    sources.set(parsed.href, { title: title.trim(), url: parsed.href });
  }
  return Array.from(sources.values());
}
