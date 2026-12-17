import "server-only";
import { cacheLife } from "next/cache";
import { z } from "zod";

/*
 * Latest posts from the Facebook Page (Graph API). Server only: the access
 * token never reaches the browser. Cached for an hour. Any failure returns
 * null and the page shows placeholder cards instead.
 */

const GRAPH_VERSION = "v21.0";
const TITLE_LENGTH = 100;

export interface FacebookPost {
  id: string;
  title: string;
  date: string;
  imageUrl: string | null;
  url: string;
}

const responseSchema = z.object({
  data: z.array(
    z.object({
      id: z.string(),
      message: z.string().optional(),
      created_time: z.string(),
      full_picture: z.url().optional(),
      permalink_url: z.url(),
    }),
  ),
});

/** First ~100 characters of the first line, cut at a word. */
export function postTitle(message: string | undefined): string {
  const firstLine = (message ?? "").split("\n").find((l) => l.trim())?.trim() ?? "";
  if (!firstLine) return "New post on our Facebook Page";
  if (firstLine.length <= TITLE_LENGTH) return firstLine;
  const cut = firstLine.slice(0, TITLE_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 60 ? cut.lastIndexOf(" ") : TITLE_LENGTH).trim()}…`;
}

export async function getLatestPosts(limit = 3): Promise<FacebookPost[] | null> {
  "use cache";
  cacheLife("hours");

  const pageId = process.env.FB_PAGE_ID;
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  if (!pageId || !token) return null;

  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${pageId}/posts`);
  url.searchParams.set("fields", "message,created_time,full_picture,permalink_url");
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("access_token", token);

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      console.error(`[facebook] Graph API returned ${res.status}`);
      return null;
    }
    const parsed = responseSchema.safeParse(await res.json());
    if (!parsed.success || parsed.data.data.length === 0) return null;

    return parsed.data.data.slice(0, limit).map((p) => ({
      id: p.id,
      title: postTitle(p.message),
      date: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
        new Date(p.created_time),
      ),
      imageUrl: p.full_picture ?? null,
      url: p.permalink_url,
    }));
  } catch (error) {
    console.error("[facebook] Could not load posts:", error instanceof Error ? error.message : error);
    return null;
  }
}
