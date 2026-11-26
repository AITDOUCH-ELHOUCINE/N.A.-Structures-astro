import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const PAGE = 'api::page.page';
const MARKER = /\[(CONFIRM|NEED|TO SOURCE)[^\]]*\]|\[X business days\]/i;

const POPULATE = {
  hero: { populate: '*' },
  sections: {
    on: Object.fromEntries(
      ['text', 'cards', 'steps', 'links', 'faq', 'cta'].map((n) => [`sections.${n}`, { populate: '*' }])
    ),
  },
};

function* strings(node: unknown, path = ''): Generator<[string, string]> {
  if (typeof node === 'string') yield [path, node];
  else if (Array.isArray(node)) for (const [i, n] of node.entries()) yield* strings(n, `${path}[${i}]`);
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node)) yield* strings(v, path ? `${path}.${k}` : k);
}

/**
 * The copy brief's [CONFIRM] / [NEED] / [TO SOURCE] markers are blocking: a page
 * that still carries one, or that an editor flagged `needs_review`, cannot be published.
 */
export function registerPublishGate(strapi: Core.Strapi) {
  strapi.documents.use(async (ctx, next) => {
    if (ctx.uid !== PAGE || ctx.action !== 'publish') return next();

    const documentId = (ctx.params as { documentId?: string }).documentId;
    if (!documentId) return next();

    const draft: any = await strapi
      .documents(PAGE)
      .findOne({ documentId, status: 'draft', populate: POPULATE as any });
    if (!draft) return next();

    const problems: string[] = [];
    if (draft.reviewStatus === 'needs_review')
      problems.push(`reviewStatus is "needs_review"${draft.reviewNote ? ` (${draft.reviewNote})` : ''}`);
    for (const [path, value] of strings({ ...draft, reviewNote: undefined })) {
      const m = value.match(MARKER);
      if (m) problems.push(`${path}: unresolved marker ${m[0]}`);
    }

    if (problems.length)
      throw new errors.ApplicationError(
        `Cannot publish "${draft.path}":\n- ${problems.slice(0, 10).join('\n- ')}${problems.length > 10 ? `\n- …and ${problems.length - 10} more` : ''}`
      );
    return next();
  });
}
