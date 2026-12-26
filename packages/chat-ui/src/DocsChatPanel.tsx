'use client';

import { useMemo } from 'react';
import { ChatDrawer } from './ChatDrawer';
import type { DocsChatShellProps } from './DocsChatShell';
import { useArticleIndex } from './integration/use-article-index';
import { KnowledgeMentionMenu } from './knowledge/KnowledgeMentionMenu';
import { useKnowledgeUi } from './knowledge/KnowledgeUiContext';

export const DocsChatPanel = ({
  resolveMentionHits, mentionHits, onSelect, ...drawerProps
}: Omit<DocsChatShellProps, 'chips' | 'onChipsChange' | 'onOpenChange'>) => {
  const { mention, toggleChip, closeMention } = useKnowledgeUi();
  const articles = useArticleIndex(drawerProps.context.summariesUrl, mention.open);
  const hits = useMemo(() => {
    if (!mention.open) return [];
    return resolveMentionHits?.(mention.query, articles) ?? mentionHits ?? [];
  }, [mention.open, mention.query, articles, resolveMentionHits, mentionHits]);

  return (
    <>
      <ChatDrawer {...drawerProps} />
      {mention.open && (
        <KnowledgeMentionMenu
          open
          query={mention.query}
          source={mention.source}
          hits={hits}
          onSelect={(ref) => {
            toggleChip(ref);
            onSelect?.(ref);
            closeMention();
          }}
          onClose={closeMention}
        />
      )}
    </>
  );
};
