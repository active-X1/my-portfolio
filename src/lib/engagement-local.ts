/**
 * Browser-only helpers for review engagement. Client side only.
 *
 * IMPORTANT: when Supabase is not configured, likes and comments fall back to localStorage so the feature still
 * works for demos. That data lives in ONE browser on ONE device. It is not shared with other visitors, it is
 * not moderated, it is lost if the visitor clears site data, and nobody else (including the site owner) can
 * see it. The UI says so wherever it is used. With Supabase configured, none of the content below is stored here:
 * only the anonymous voter token is kept in the browser.
 */
import type { ReviewComment } from "@/types";

const VOTER_KEY = "portfolio:voter-id:v1";
const STORE_KEY = "portfolio:review-engagement-demo:v1";

interface LocalReviewData {
  liked: boolean;
  comments: ReviewComment[];
}
type LocalStore = Record<string, LocalReviewData>;

function randomUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(b);
  else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

let memoryVoter: string | null = null;

/** Anonymous per-browser token. Falls back to a per-page-load value when storage is blocked. */
export function getVoterId(): string {
  try {
    const existing = window.localStorage.getItem(VOTER_KEY);
    if (existing) return existing;
    const created = randomUuid();
    window.localStorage.setItem(VOTER_KEY, created);
    return created;
  } catch {
    memoryVoter ??= randomUuid();
    return memoryVoter;
  }
}

function readStore(): LocalStore {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? (parsed as LocalStore) : {};
  } catch {
    return {};
  }
}

function writeStore(store: LocalStore): boolean {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function readLocal(reviewId: string): LocalReviewData {
  const entry = readStore()[reviewId];
  const comments = Array.isArray(entry?.comments)
    ? entry.comments.filter(
        (c) => c && typeof c.id === "string" && typeof c.name === "string" && typeof c.message === "string" && typeof c.createdAt === "string",
      )
    : [];
  return { liked: entry?.liked === true, comments };
}

/** Returns the new liked state, or null if the browser would not save it. */
export function toggleLocalLike(reviewId: string): boolean | null {
  const store = readStore();
  const current = readLocal(reviewId);
  const next = { ...current, liked: !current.liked };
  store[reviewId] = next;
  return writeStore(store) ? next.liked : null;
}

/** Returns the saved comment, or null if the browser would not save it. */
export function addLocalComment(reviewId: string, name: string, message: string): ReviewComment | null {
  const store = readStore();
  const current = readLocal(reviewId);
  const comment: ReviewComment = { id: randomUuid(), name, message, createdAt: new Date().toISOString() };
  store[reviewId] = { ...current, comments: [...current.comments, comment] };
  return writeStore(store) ? comment : null;
}
