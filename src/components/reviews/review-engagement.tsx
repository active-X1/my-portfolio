"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { AlertCircle, CheckCircle2, Heart, Loader2, MessageCircle } from "lucide-react";
import type { ReviewComment } from "@/types";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { commentSchema, fieldErrors } from "@/lib/validation";
import { addLocalComment, getVoterId, readLocal, toggleLocalLike } from "@/lib/engagement-local";
import { cn, formatDate } from "@/lib/utils";

/**
 * Like button and comments for one review.
 *
 * Two modes, chosen by the server:
 * - "remote": Supabase is configured. Likes and approved comments come from the database through /api/reviews/[id]/*,
 *   shared by every visitor. New comments are held for approval, like reviews.
 * - "local": Supabase is NOT configured, so the feature works as a demo using localStorage. That data lives in this
 *   one browser only: it is not shared with other visitors, not moderated, and lost if site data is cleared.
 *   The interface says so. See src/lib/engagement-local.ts.
 *
 * Counts always start from the real stored data (zero until someone likes a review). Nothing is pre-filled.
 */

type Mode = "loading" | "remote" | "local" | "error";
type PostStatus = "idle" | "submitting" | "pending" | "added" | "error";

interface RemoteEngagement {
  configured: boolean;
  likes?: number;
  liked?: boolean;
  comments?: ReviewComment[];
}

const endpoint = (reviewId: string, path: string) => `/api/reviews/${encodeURIComponent(reviewId)}/${path}`;

export function ReviewEngagement({ reviewId, reviewerName }: { reviewId: string; reviewerName: string }) {
  const uid = useId();
  const panelId = `${uid}-comments`;

  const [mode, setMode] = useState<Mode>("loading");
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<ReviewComment[]>([]);
  const [open, setOpen] = useState(false);
  const [likeBusy, setLikeBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [announce, setAnnounce] = useState("");

  const [values, setValues] = useState({ name: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<PostStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const load = useCallback(
    async (signal?: AbortSignal) => {
      setMode("loading");
      try {
        const res = await fetch(`${endpoint(reviewId, "engagement")}?voter=${encodeURIComponent(getVoterId())}`, {
          cache: "no-store",
          signal,
        });
        const data = (await res.json().catch(() => null)) as RemoteEngagement | null;
        if (res.ok && data && data.configured === false) {
          const local = readLocal(reviewId);
          setLiked(local.liked);
          setLikes(local.liked ? 1 : 0);
          setComments(local.comments);
          setMode("local");
          return;
        }
        if (res.ok && data?.configured) {
          setLikes(data.likes ?? 0);
          setLiked(Boolean(data.liked));
          setComments(data.comments ?? []);
          setMode("remote");
          return;
        }
        setMode("error");
      } catch {
        if (!signal?.aborted) setMode("error");
      }
    },
    [reviewId],
  );

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function onLike() {
    if (likeBusy || (mode !== "remote" && mode !== "local")) return;
    setActionError("");

    if (mode === "local") {
      const next = toggleLocalLike(reviewId);
      if (next === null) {
        setActionError("Your browser would not save this like. Check that site storage is allowed.");
        return;
      }
      setLiked(next);
      setLikes(next ? 1 : 0);
      setAnnounce(next ? "Liked. 1 like." : "Like removed. 0 likes.");
      return;
    }

    // Remote: update at once, then replace with the server's count (or undo on failure).
    const previous = { liked, likes };
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes(Math.max(0, likes + (nextLiked ? 1 : -1)));
    setLikeBusy(true);
    try {
      const res = await fetch(endpoint(reviewId, "like"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voter: getVoterId() }),
      });
      const data = (await res.json().catch(() => ({}))) as { likes?: number; liked?: boolean; message?: string };
      if (!res.ok || typeof data.likes !== "number") throw new Error(data.message ?? "Your like could not be saved.");
      setLikes(data.likes);
      setLiked(Boolean(data.liked));
      setAnnounce(`${data.liked ? "Liked" : "Like removed"}. ${data.likes} ${data.likes === 1 ? "like" : "likes"}.`);
    } catch (e) {
      setLiked(previous.liked);
      setLikes(previous.likes);
      setActionError(e instanceof Error && e.message ? e.message : "Your like could not be saved.");
    } finally {
      setLikeBusy(false);
    }
  }

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const parsed = commentSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("idle");
      return;
    }
    setErrors({});

    if (mode === "local") {
      const saved = addLocalComment(reviewId, parsed.data.name, parsed.data.message);
      if (!saved) {
        setFeedback("Your browser would not save this comment. Check that site storage is allowed.");
        setStatus("error");
        return;
      }
      setComments((c) => [...c, saved]);
      setValues((v) => ({ ...v, message: "" }));
      setStatus("added");
      setAnnounce("Comment added.");
      return;
    }

    if (mode !== "remote") return;
    setStatus("submitting");
    try {
      const res = await fetch(endpoint(reviewId, "comments"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; fields?: Record<string, string> };
      if (res.ok) {
        setValues((v) => ({ ...v, message: "" }));
        setStatus("pending");
        setAnnounce("Comment received. It will appear once approved.");
        return;
      }
      if (data.fields) setErrors(data.fields);
      setFeedback(data.message ?? "Your comment could not be posted.");
      setStatus("error");
    } catch {
      setFeedback("The network request failed. Your comment was not saved.");
      setStatus("error");
    }
  }

  const ready = mode === "remote" || mode === "local";
  const count = mode === "loading" ? "–" : String(likes);

  return (
    <div className="mt-5 border-t border-border pt-4">
      <div role="group" aria-label={`Like or comment on the review by ${reviewerName}`} className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          aria-pressed={liked}
          disabled={!ready || likeBusy}
          onClick={onLike}
          className={cn("h-11 px-4 sm:h-10", liked && "border-accent bg-accent/10 text-link")}
        >
          <Heart className={cn("h-4 w-4", liked && "fill-current")} aria-hidden="true" />
          Like
          <span aria-hidden="true" className="tabular-nums text-muted-foreground">
            {count}
          </span>
          <span className="sr-only">
            ({likes} {likes === 1 ? "like" : "likes"})
          </span>
        </Button>

        <Button
          variant="outline"
          aria-expanded={open}
          aria-controls={panelId}
          disabled={!ready}
          onClick={() => setOpen((o) => !o)}
          className="h-11 px-4 sm:h-10"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Comments
          <span aria-hidden="true" className="tabular-nums text-muted-foreground">
            {mode === "loading" ? "–" : comments.length}
          </span>
          <span className="sr-only">
            ({comments.length} {comments.length === 1 ? "comment" : "comments"})
          </span>
        </Button>

        {mode === "local" && (
          <p className="w-full text-xs leading-5 text-muted-foreground sm:ml-auto sm:w-auto">Demo mode: saved only in this browser.</p>
        )}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      {mode === "error" && (
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-danger" role="alert">
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Likes and comments could not be loaded.
          </span>
          <button type="button" onClick={() => void load()} className="font-medium text-link underline underline-offset-2">
            Try again
          </button>
        </p>
      )}

      {actionError && (
        <p className="mt-3 flex items-start gap-2 text-sm text-danger" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {actionError}
        </p>
      )}

      {open && ready && (
        <div id={panelId} className="mt-4 space-y-5 animate-pop-in">
          {mode === "local" && (
            <p className="rounded-lg border border-border bg-muted/50 p-3 text-xs leading-5 text-muted-foreground" role="note">
              Demo mode: this site has no database connected for comments yet, so likes and comments are saved only in your browser. Other
              visitors will not see them.
            </p>
          )}

          {comments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No comments yet. Be the first to comment.</p>
          ) : (
            <ul className="space-y-3" aria-label={`Comments on the review by ${reviewerName}`}>
              {comments.map((c) => (
                <li key={c.id} className="rounded-lg bg-muted/50 px-3.5 py-3 text-sm">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-medium">{c.name}</span>
                    <time dateTime={c.createdAt} className="text-xs text-muted-foreground">
                      {formatDate(c.createdAt)}
                    </time>
                  </p>
                  <p className="mt-1 whitespace-pre-line break-words leading-6">{c.message}</p>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <Field label="Your name" htmlFor={`${uid}-name`} error={errors.name}>
              <Input
                id={`${uid}-name`}
                value={values.name}
                onChange={set("name")}
                autoComplete="name"
                maxLength={80}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              />
            </Field>
            <Field label="Comment" htmlFor={`${uid}-message`} error={errors.message}>
              <Textarea
                id={`${uid}-message`}
                value={values.message}
                onChange={set("message")}
                rows={3}
                maxLength={500}
                required
                className="min-h-24"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${uid}-message-error` : undefined}
              />
            </Field>

            {/* Honeypot: hidden from people, visible to bots. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor={`${uid}-website`}>Website</label>
              <input id={`${uid}-website`} tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
            </div>

            {status === "error" && (
              <p className="flex items-start gap-2 text-sm text-danger" role="alert">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {feedback}
              </p>
            )}
            {(status === "pending" || status === "added") && (
              <p className="flex items-start gap-2 text-sm text-success" role="status">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {status === "pending"
                  ? "Thank you. Your comment is waiting for approval and will appear here once I have approved it."
                  : "Comment added. It is saved only in this browser."}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={status === "submitting"} className="h-11 sm:h-10">
                {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {status === "submitting" ? "Posting" : "Post comment"}
              </Button>
              <p className="text-xs text-muted-foreground">
                {mode === "remote" ? "Comments are checked before they are shown." : "Up to 500 characters."}
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
