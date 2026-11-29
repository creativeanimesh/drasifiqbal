import "server-only";
import { get, list, put } from "@vercel/blob";

/** Client-review comments are collected on preview deployments (and locally), never on production. */
export function feedbackEnabled() {
  return process.env.VERCEL_ENV !== "production" || process.env.FEEDBACK_ENABLED === "1";
}

export type FeedbackComment = {
  id: string;
  name: string;
  message: string;
  /** Exact text the reviewer highlighted, if any. */
  quote: string;
  /** CSS path of the element the comment is pinned to. */
  selector: string;
  /** Short text of that element, to identify it in the list. */
  context: string;
  path: string;
  viewport: string;
  createdAt: string;
  resolved: boolean;
};

const PREFIX = "feedback/";

export async function listComments(): Promise<FeedbackComment[]> {
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  const items = await Promise.all(
    blobs.map(async (b) => {
      try {
        const res = await get(b.pathname, { access: "private", useCache: false });
        if (!res) return null;
        const text = await new Response(res.stream).text();
        return JSON.parse(text) as FeedbackComment;
      } catch {
        return null;
      }
    }),
  );
  return items
    .filter((c): c is FeedbackComment => !!c)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function saveComment(c: FeedbackComment) {
  await put(`${PREFIX}${c.id}.json`, JSON.stringify(c), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function getComment(id: string): Promise<FeedbackComment | null> {
  const res = await get(`${PREFIX}${id}.json`, { access: "private", useCache: false });
  if (!res) return null;
  return JSON.parse(await new Response(res.stream).text()) as FeedbackComment;
}
