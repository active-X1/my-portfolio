import type { ReviewComment } from "@/types";
import { getApprovedReviews } from "./reviews";
import { getSupabaseConfig } from "./supabase";

/**
 * Server-side access to review likes and comments in Supabase, next to the reviews themselves.
 *
 * - Likes live in `review_likes` and are only reachable through two SQL functions, so the public key can
 *   never read or delete other people's voter ids.
 * - Comments live in `review_comments`. Anyone can submit one (status "pending"); only approved ones are readable.
 *
 * See supabase/schema.sql. Everything here uses the public anon key only.
 */

export interface Engagement {
  likes: number;
  liked: boolean;
  comments: ReviewComment[];
}

interface LikeRow {
  likes: number | string;
  liked: boolean;
}

interface CommentRow {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

function headers(key: string, json = false): HeadersInit {
  return { apikey: key, Authorization: `Bearer ${key}`, ...(json ? { "Content-Type": "application/json" } : {}) };
}

/** Only reviews that are actually shown on the site can receive likes and comments. */
export async function reviewExists(reviewId: string): Promise<boolean> {
  const reviews = await getApprovedReviews();
  return reviews.some((r) => r.id === reviewId);
}

async function rpcLike(fn: "get_review_likes" | "toggle_review_like", reviewId: string, voter: string): Promise<{ likes: number; liked: boolean } | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  const res = await fetch(`${cfg.url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: headers(cfg.key, true),
    body: JSON.stringify({ p_review_id: reviewId, p_voter: voter }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${fn} failed with ${res.status}`);
  const rows = (await res.json()) as LikeRow[];
  const row = rows[0];
  return { likes: Number(row?.likes ?? 0), liked: Boolean(row?.liked) };
}

export async function getEngagement(reviewId: string, voter: string | null): Promise<Engagement | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  const likesPromise = voter
    ? rpcLike("get_review_likes", reviewId, voter)
    : rpcLike("get_review_likes", reviewId, "00000000-0000-0000-0000-000000000000");
  const commentsPromise = fetch(
    `${cfg.url}/rest/v1/review_comments?select=id,name,message,created_at&review_id=eq.${encodeURIComponent(reviewId)}&status=eq.approved&order=created_at.asc&limit=100`,
    { headers: headers(cfg.key), cache: "no-store" },
  );
  const [likes, commentsRes] = await Promise.all([likesPromise, commentsPromise]);
  if (!likes || !commentsRes.ok) throw new Error("Engagement could not be loaded.");
  const rows = (await commentsRes.json()) as CommentRow[];
  return {
    likes: likes.likes,
    liked: voter ? likes.liked : false,
    comments: rows.map((r) => ({ id: r.id, name: r.name, message: r.message, createdAt: r.created_at })),
  };
}

export async function toggleLike(reviewId: string, voter: string): Promise<{ likes: number; liked: boolean } | null> {
  return rpcLike("toggle_review_like", reviewId, voter);
}

/** Stores a comment as "pending". Returns false when no backend is configured. */
export async function addComment(reviewId: string, name: string, message: string): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg) return false;
  const res = await fetch(`${cfg.url}/rest/v1/review_comments`, {
    method: "POST",
    headers: { ...headers(cfg.key, true), Prefer: "return=minimal" },
    body: JSON.stringify({ review_id: reviewId, name, message }),
  });
  if (!res.ok) throw new Error(`Supabase comment insert failed with ${res.status}`);
  return true;
}
