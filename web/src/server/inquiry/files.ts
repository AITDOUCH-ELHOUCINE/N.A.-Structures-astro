/**
 * Drawings sent with an inquiry. They are private client documents: stored outside the web root
 * (never in the CMS media library, which is public) and downloaded only through a signed link.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 25 * 1024 * 1024;
const LINK_DAYS = 60;

export type Upload = { name: string; bytes: Uint8Array };

const starts = (bytes: Uint8Array, ...head: number[]) => head.every((b, i) => bytes[i] === b);
const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));

/** The extension must be allowed and the content must look like it. */
const TYPES: Record<string, (bytes: Uint8Array) => boolean> = {
  pdf: (b) => starts(b, ...ascii("%PDF-")),
  jpg: (b) => starts(b, 0xff, 0xd8, 0xff),
  jpeg: (b) => starts(b, 0xff, 0xd8, 0xff),
  png: (b) => starts(b, 0x89, 0x50, 0x4e, 0x47),
  dwg: (b) => starts(b, ...ascii("AC10")),
  dxf: (b) => !b.subarray(0, 512).includes(0),
  zip: (b) => starts(b, 0x50, 0x4b, 0x03, 0x04),
};

const extension = (name: string) => name.slice(name.lastIndexOf(".") + 1).toLowerCase();

/** A message for the visitor, or null when every file is acceptable. */
export function checkUploads(files: Upload[]): string | null {
  if (files.length > MAX_FILES) return `Attach at most ${MAX_FILES} files.`;
  if (files.reduce((n, f) => n + f.bytes.length, 0) > MAX_TOTAL_BYTES) return "Attachments are limited to 25 MB in total. Use the link field for larger sets.";
  for (const f of files) {
    if (f.bytes.length > MAX_FILE_BYTES) return `${f.name}: each file is limited to 10 MB.`;
    const looksRight = TYPES[extension(f.name)];
    if (!looksRight || !looksRight(f.bytes)) return `${f.name}: only PDF, JPG, PNG, DWG, DXF and ZIP files are accepted.`;
  }
  return null;
}

/** No folders, no hidden files, nothing a file system or an email client would trip over. */
export function safeName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const clean = base.normalize("NFKD").replace(/[^\w. -]/g, "").replace(/^[. ]+/, "").trim();
  return clean.slice(-100) || "file";
}

const sign = (secret: string, id: string, file: string, expires: number) =>
  createHmac("sha256", secret).update(`${id}/${file}/${expires}`).digest("hex");

export type FileStore = { dir: string; secret?: string; siteUrl: string; now: () => Date };

/** Writes the files and returns one line per file: its name and where the team gets it. */
export async function saveUploads(store: FileStore, id: string, files: Upload[]): Promise<string[]> {
  if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) throw new Error("bad submission id");
  const folder = join(store.dir, id);
  await mkdir(folder, { recursive: true });
  const expires = store.now().getTime() + LINK_DAYS * 86_400_000;
  const lines: string[] = [];
  for (const [i, f] of files.entries()) {
    const name = `${i + 1}-${safeName(f.name)}`;
    await writeFile(join(folder, name), f.bytes);
    if (!store.secret) lines.push(`${name}: on the server in ${id}/`);
    else {
      const query = new URLSearchParams({ id, file: name, expires: String(expires), sig: sign(store.secret, id, name, expires) });
      lines.push(`${name}: ${store.siteUrl.replace(/\/$/, "")}/api/inquiry-file?${query}`);
    }
  }
  return lines;
}

/** Path of a file for a valid, unexpired link; otherwise null. */
export function resolveLink(store: FileStore, query: URLSearchParams): string | null {
  const id = query.get("id") ?? "";
  const file = query.get("file") ?? "";
  const expires = Number(query.get("expires"));
  const given = Buffer.from(query.get("sig") ?? "");
  if (!store.secret || !/^[A-Za-z0-9-]{8,64}$/.test(id) || file !== safeName(file) || !(expires > store.now().getTime())) return null;
  const expected = Buffer.from(sign(store.secret, id, file, expires));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return join(store.dir, id, file);
}
