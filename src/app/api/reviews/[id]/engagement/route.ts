import { NextResponse } from "next/server";
import { reviewIdSchema, voterIdSchema } from "@/lib/validation";
import { getEngagement, reviewExists } from "@/lib/engagement";
import { getSupabaseConfig } from "@/lib/supabase";
import { clientKey, isRateLimited } from "@/lib/rate-limit";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Likes and approved comments for one review.
 * Answers `{ configured: false }` when Supabase is not set up, which tells the page to use its
 * browser-only demo mode instead (see components/reviews/review-engagement.tsx).
 */
export async function GET(req: Request, { params }: Ctx) {
  if (!getSupabaseConfig()) return NextResponse.json({ configured: false });

  if (isRateLimited(`engagement-read:${clientKey(req)}`, 120, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "rate_limited", message: "Too many requests. Try again later." }, { status: 429 });
  }
  const { id } = await params;
  if (!reviewIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "validation", message: "Invalid review." }, { status: 422 });
  }
  const voterParam = new URL(req.url).searchParams.get("voter");
  const voter = voterParam && voterIdSchema.safeParse(voterParam).success ? voterParam : null;

  if (!(await reviewExists(id))) {
    return NextResponse.json({ error: "not_found", message: "Review not found." }, { status: 404 });
  }
  try {
    const engagement = await getEngagement(id, voter);
    if (!engagement) return NextResponse.json({ configured: false });
    return NextResponse.json({ configured: true, ...engagement }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "upstream", message: "Likes and comments could not be loaded." }, { status: 502 });
  }
}
