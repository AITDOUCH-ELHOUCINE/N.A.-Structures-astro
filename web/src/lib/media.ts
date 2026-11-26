/**
 * Serves the optimized variant of a /media asset (see scripts/optimize-media.mjs) with real
 * dimensions, so images never cause layout shift. Unknown paths pass through unchanged.
 */
import manifest from "./media-manifest.json";

type Entry = { src: string; width?: number; height?: number };
const images = manifest.images as Record<string, Entry>;
const videos = manifest.videos as Record<string, string>;

export function img(src: string | undefined): { src: string; width?: number; height?: number } {
  if (!src) return { src: "" };
  return images[src] ?? { src };
}

export const video = (src: string): string => videos[src] ?? src;
