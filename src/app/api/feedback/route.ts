import { randomUUID } from "node:crypto";
import { feedbackEnabled, getComment, listComments, saveComment, type FeedbackComment } from "@/lib/feedback";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

function disabled() {
  return Response.json({ error: "Feedback is only available on preview links." }, { status: 404 });
}

function storageError(e: unknown) {
  console.error("[feedback] storage error", e);
  return Response.json(
    { error: "Comments can't be saved right now. Please try again in a minute." },
    { status: 503 },
  );
}

export async function GET() {
  if (!feedbackEnabled()) return disabled();
  try {
    return Response.json({ comments: await listComments() }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return storageError(e);
  }
}

export async function POST(request: Request) {
  if (!feedbackEnabled()) return disabled();
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const message = clip(body.message, 2000);
  if (message.length < 2) return Response.json({ error: "Please write a message." }, { status: 400 });

  const comment: FeedbackComment = {
    id: `${Date.now().toString(36)}-${randomUUID().slice(0, 8)}`,
    name: clip(body.name, 60) || "Reviewer",
    message,
    quote: clip(body.quote, 500),
    selector: clip(body.selector, 600),
    context: clip(body.context, 120),
    path: clip(body.path, 200) || "/",
    viewport: clip(body.viewport, 20),
    createdAt: new Date().toISOString(),
    resolved: false,
  };

  try {
    await saveComment(comment);
    return Response.json({ comment }, { status: 201 });
  } catch (e) {
    return storageError(e);
  }
}

export async function PATCH(request: Request) {
  if (!feedbackEnabled()) return disabled();
  try {
    const { id, resolved } = (await request.json()) as { id?: string; resolved?: boolean };
    if (!id || !/^[a-z0-9-]{6,40}$/.test(id)) return Response.json({ error: "Invalid id." }, { status: 400 });
    const existing = await getComment(id);
    if (!existing) return Response.json({ error: "Comment not found." }, { status: 404 });
    const updated = { ...existing, resolved: !!resolved };
    await saveComment(updated);
    return Response.json({ comment: updated });
  } catch (e) {
    return storageError(e);
  }
}
