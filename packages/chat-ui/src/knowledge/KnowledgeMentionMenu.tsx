'use client';

import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/react-dom';
import { useChatSurface } from '../ChatUiProvider';
import { createPortal } from 'react-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { KnowledgeRef } from '@acongm-peng/kb-catalog';
import type { KnowledgeSearchHit } from '@acongm-peng/kb-catalog';
import type { KnowledgePickerSource } from './KnowledgeUiContext';

export type KnowledgeMentionMenuProps = {
  open: boolean;
  query: string;
  source?: KnowledgePickerSource;
  hits: KnowledgeSearchHit[];
  onSelect: (ref: KnowledgeRef) => void;
  onClose: () => void;
};

function titleForSource(source: KnowledgePickerSource): string {
  switch (source) {
    case 'at':
      return '引用知识';
    case 'plus':
      return '关联知识';
    default: {
      const _exhaustive: never = source;
      return _exhaustive;
    }
  }
}

export function KnowledgeMentionMenu({
  open: requested,
  query,
  source = 'at',
  hits,
  onSelect,
  onClose,
}: KnowledgeMentionMenuProps) {
  const { portalContainer, active: enabled = true } = useChatSurface();
  const open = requested && enabled;
  const { refs, floatingStyles, isPositioned } = useFloating({
    open,
    strategy: 'fixed',
    placement: 'top-start',
    middleware: [
      offset(8),
      flip({ padding: 12 }),
      shift({ padding: 12 }),
      size({
        padding: 12,
        apply({ availableHeight, placement, elements }) {
          const height = `${availableHeight}px`;
          elements.floating.style.setProperty(
            '--acongm-mention-space',
            placement.startsWith('top') ? `calc(${height} - var(--ac-header-height, 0px))` : height,
          );
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  useEffect(() => {
    if (open) refs.setReference((portalContainer ?? document).querySelector('.acongm-gpt-composer'));
  }, [open, refs, portalContainer]);
  const [active, setActive] = useState(0);
  const activeOption = useRef<HTMLButtonElement>(null);
  const visible = useMemo(() => hits.slice(0, 12), [hits]);
  const title = titleForSource(source);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (isPositioned) activeOption.current?.scrollIntoView({ block: 'nearest' });
  }, [active, isPositioned]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.isComposing) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(visible.length - 1, 0)));
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        return;
      }
      if (event.key === 'Enter' && visible[active]) {
        event.stopPropagation();
        event.preventDefault();
        onSelect(visible[active].ref);
      }
    };
    if (portalContainer) {
      portalContainer.addEventListener('keydown', onKey, true);
      return () => portalContainer.removeEventListener('keydown', onKey, true);
    }
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, portalContainer, visible, active, onClose, onSelect]);

  if (!open) return null;

  return createPortal(
    <div
      ref={refs.setFloating}
      className="acongm-mention-menu"
      style={{ ...floatingStyles, visibility: isPositioned ? 'visible' : 'hidden' }}
      data-source={source}
      role="listbox"
      aria-label={title}
    >
      <div className="acongm-mention-menu__head">
        {title}
        {query ? ` · ${query}` : ''}
        <button type="button" onClick={onClose}>
          关闭
        </button>
      </div>
      {visible.length === 0 ? (
        <p className="acongm-mention-menu__empty">无匹配</p>
      ) : (
        <ul>
          {visible.map((hit, index) => (
            <li key={hit.ref.id}>
              <button
                ref={index === active ? activeOption : undefined}
                type="button"
                role="option"
                aria-selected={index === active}
                className={index === active ? 'is-active' : undefined}
                onMouseMove={() => setActive(index)}
                onClick={() => onSelect(hit.ref)}
              >
                <span>{hit.ref.title}</span>
                <small>
                  {hit.ref.level}
                  {hit.subtitle ? ` · ${hit.subtitle}` : ''}
                </small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>,
    portalContainer ?? document.body,
  );
}
