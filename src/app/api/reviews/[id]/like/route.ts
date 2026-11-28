import { NextResponse } from "next/server";
import { reviewIdSchema, voterIdSchema } from "@/lib/validation";
import { reviewExists, toggleLike } from "@/lib/engagement";
import { getSupabaseConfig } from "@/lib/supabase";
import { clientKey, isRateLimited } from "@/lib/rate-limit";

type Ctx = { params: Promise<{ id: string }> };

/** Toggles this browser's like on a review. Body: `{ "voter": "<uuid>" }`. */
export async function POST(req: Request, { params }: Ctx) {
  if (!getSupabaseConfig()) {
    return NextResponse.json({ error: "not_configured", message: "Likes are not set up on this site yet." }, { status: 503 });
  }
  if (isRateLimited(`like:${clientKey(req)}`, 60, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "rate_limited", message: "Too many likes. Try again later." }, { status: 429 });
  }
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json", message: "The request could not be read." }, { status: 400 });
  }
  const voter = typeof body === "object" && body !== null ? (body as { voter?: unknown }).voter : undefined;
  if (!reviewIdSchema.safeParse(id).success || !voterIdSchema.safeParse(voter).success) {
    return NextResponse.json({ error: "validation", message: "The request was not valid." }, { status: 422 });
  }
  if (!(await reviewExists(id))) {
    return NextResponse.json({ error: "not_found", message: "Review not found." }, { status: 404 });
  }
  try {
    const result = await toggleLike(id, voter as string);
    if (!result) {
      return NextResponse.json({ error: "not_configured", message: "Likes are not set up on this site yet." }, { status: 503 });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "upstream", message: "Your like could not be saved. Please try again." }, { status: 502 });
  }
}
