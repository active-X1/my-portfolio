import { NextResponse } from "next/server";
import { commentSchema, fieldErrors, reviewIdSchema } from "@/lib/validation";
import { addComment, reviewExists } from "@/lib/engagement";
import { getSupabaseConfig } from "@/lib/supabase";
import { clientKey, isRateLimited } from "@/lib/rate-limit";

type Ctx = { params: Promise<{ id: string }> };

/** Submits a comment. It is stored as "pending" and shown once approved in the Supabase dashboard. */
export async function POST(req: Request, { params }: Ctx) {
  if (isRateLimited(`comment:${clientKey(req)}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "rate_limited", message: "Too many comments. Try again later." }, { status: 429 });
  }
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json", message: "The request could not be read." }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing, but store nothing.
  if (typeof body === "object" && body !== null && "website" in body && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true, pending: true }, { status: 201 });
  }
  if (!reviewIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "validation", message: "Invalid review." }, { status: 422 });
  }
  const parsed = commentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation", fields: fieldErrors(parsed.error) }, { status: 422 });
  }
  if (!getSupabaseConfig()) {
    return NextResponse.json({ error: "not_configured", message: "Comments are not set up on this site yet. Nothing was saved." }, { status: 503 });
  }
  if (!(await reviewExists(id))) {
    return NextResponse.json({ error: "not_found", message: "Review not found." }, { status: 404 });
  }
  try {
    await addComment(id, parsed.data.name, parsed.data.message);
  } catch {
    return NextResponse.json({ error: "upstream", message: "Your comment could not be saved. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, pending: true }, { status: 201 });
}
