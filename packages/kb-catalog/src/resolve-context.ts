import type { ChatV1Context } from '@acongm-peng/kb-types';
import type { KnowledgeRef } from './types';

export const GENERAL_CONTEXT: ChatV1Context = {
  scope: 'module',
  pagePath: '/',
  moduleKey: '_general',
  title: '通用对话',
  tags: [],
};

// 选中多个引用时，同级保持原顺序，URL 和请求上下文使用同一个主引用。
export const primaryKnowledgeRef = (refs: readonly KnowledgeRef[]) =>
  refs.find((ref) => ref.level === 'article') ??
  refs.find((ref) => ref.level === 'module') ??
  refs[0];

export function resolveChatV1Context(
  refs: KnowledgeRef[],
  options: { content?: string; tags?: string[] } = {},
): ChatV1Context {
  if (!refs.length) {
    return {
      ...GENERAL_CONTEXT,
      tags: options.tags ?? [],
      content: options.content,
    };
  }

  const primary = primaryKnowledgeRef(refs);

  if (primary.level === 'article' && primary.moduleKey && primary.pagePath) {
    return {
      scope: 'article',
      pagePath: primary.pagePath,
      moduleKey: primary.moduleKey,
      title: primary.title,
      tags: options.tags ?? [],
      content: options.content,
    };
  }

  if (primary.level === 'module' && primary.moduleKey) {
    return {
      scope: 'module',
      pagePath: `/${primary.moduleKey}/README.md`,
      moduleKey: primary.moduleKey,
      title: primary.title,
      tags: options.tags ?? [],
      content: options.content,
    };
  }

  // domain-only
  return {
    scope: 'module',
    pagePath: '/',
    moduleKey: '_general',
    title: primary.title,
    tags: [...(options.tags ?? []), `domain:${primary.domainId ?? ''}`].filter(
      Boolean,
    ),
    content: options.content,
  };
}
