'use client';

import { useEffect, useState } from 'react';
import {
  buildArticleIndex,
  type ArticleIndexEntry,
} from '@acongm-peng/kb-catalog';
import { loadSummaryV1Snapshot } from '@acongm-peng/agent-session-sdk';

export function useArticleIndex(summariesUrl: string | undefined, open: boolean) {
  const [index, setIndex] = useState<{ url: string; articles: ArticleIndexEntry[] }>();

  useEffect(() => {
    if (!open || !summariesUrl || index?.url === summariesUrl) return;
    let cancelled = false;
    void loadSummaryV1Snapshot(summariesUrl)
      .then((snapshot) => {
        if (!cancelled) {
          setIndex({ url: summariesUrl, articles: buildArticleIndex(snapshot.files ?? {}) });
        }
      })
      .catch((error: unknown) => {
        // Module search stays available. Reopening retries via the SDK.
        if (!cancelled) console.warn('[chat] Could not load article index', error);
      });
    return () => {
      cancelled = true;
    };
  }, [open, summariesUrl, index?.url]);

  return index && index.url === summariesUrl ? index.articles : undefined;
}
