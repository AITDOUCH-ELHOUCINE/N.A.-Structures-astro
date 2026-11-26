import { site } from "./site";

type StrapiListResponse<T> = {
  data: T[];
  meta?: unknown;
};

type StrapiSingleResponse<T> = {
  data: T | null;
  meta?: unknown;
};

export type StrapiPage = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  path: string;
  excerpt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  publishedAt?: string | null;
};

const defaultHeaders = {
  "Content-Type": "application/json",
};

function url(path: string, params?: Record<string, string>) {
  const base = site.strapiUrl.replace(/\/$/, "");
  const u = new URL(`${base}/api${path}`);
  if (params) {
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  }
  return u.toString();
}

/** Soft-fail fetch so page stubs still render when CMS is offline. */
export async function fetchStrapiPage(slug: string): Promise<StrapiPage | null> {
  try {
    const res = await fetch(
      url("/pages", {
        "filters[slug][$eq]": slug,
        "pagination[pageSize]": "1",
      }),
      { headers: defaultHeaders },
    );
    if (!res.ok) return null;
    const json = (await res.json()) as StrapiListResponse<StrapiPage>;
    return json.data?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function fetchStrapiPages(): Promise<StrapiPage[]> {
  try {
    const res = await fetch(url("/pages", { "pagination[pageSize]": "100" }), {
      headers: defaultHeaders,
    });
    if (!res.ok) return [];
    const json = (await res.json()) as StrapiListResponse<StrapiPage>;
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function checkStrapiHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${site.strapiUrl.replace(/\/$/, "")}/_health`, {
      method: "GET",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export type ProjectInquiryPayload = {
  role: string;
  region: string;
  scale?: string;
  timeline?: string;
  projectType?: string;
  name: string;
  firm?: string;
  email: string;
  drawingsUrl?: string;
};

/** Map kebab-case form values to Strapi underscore enums. */
export function toStrapiInquiry(
  raw: Record<string, string>,
): ProjectInquiryPayload {
  const mapEnum = (v: string) => v.replace(/-/g, "_");
  return {
    role: mapEnum(raw.role || ""),
    region: mapEnum(raw.region || ""),
    scale: raw.scale || undefined,
    timeline: raw.timeline || undefined,
    projectType: raw.projectType || undefined,
    name: raw.name || "",
    firm: raw.firm || undefined,
    email: raw.email || "",
    drawingsUrl: raw.drawingsUrl || undefined,
  };
}

export async function submitProjectInquiry(
  payload: ProjectInquiryPayload,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(url("/project-inquiries"), {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify({ data: payload }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return {
        ok: false,
        error:
          text ||
          `Submission failed (${res.status}). Check that Strapi is running.`,
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Could not reach the server. Start Strapi on port 1337, then try again.",
    };
  }
}

export type { StrapiListResponse, StrapiSingleResponse };
