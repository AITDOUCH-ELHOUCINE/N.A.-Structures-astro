/** Replace {{facts.key}} tokens in every string of a content tree. No imports: also run by scripts/validate-content.ts. */
type FactMap = Record<string, { value: string }>;

const TOKEN = /\{\{\s*facts\.([A-Za-z0-9_]+)\s*\}\}/g;

export type Format = (value: string) => string;

export function resolveString(s: string, facts: FactMap, format: Format = (v) => v): string {
  return s.replace(TOKEN, (_m, key: string) => {
    const f = facts[key];
    if (!f) throw new Error(`Unknown fact token {{facts.${key}}}`);
    return format(f.value);
  });
}

export function resolveFacts<T>(node: T, facts: FactMap, format?: Format): T {
  if (typeof node === "string") return resolveString(node, facts, format) as T;
  if (Array.isArray(node)) return node.map((n) => resolveFacts(n, facts, format)) as T;
  if (node && typeof node === "object") {
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, resolveFacts(v, facts, format)]),
    ) as T;
  }
  return node;
}

export const factTokens = (s: string): string[] =>
  [...s.matchAll(TOKEN)].map((m) => m[1]);
