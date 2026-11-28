import Link from "next/link";
import { Quote } from "lucide-react";
import type { Review } from "@/types";
import { getProject } from "@/data/projects";
import { formatDate } from "@/lib/utils";
import { StarRating } from "@/components/ui/star-rating";
import { ReviewEngagement } from "./review-engagement";

export function ReviewCard({ review }: { review: Review }) {
  const project = review.projectSlug ? getProject(review.projectSlug) : undefined;
  const byline = [review.role, review.organization].filter(Boolean).join(", ");
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-5 sm:p-6">
      {typeof review.rating === "number" ? (
        <StarRating rating={review.rating} />
      ) : (
        <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
      )}
      <blockquote className="mt-4 text-[0.95rem] leading-7">{review.message}</blockquote>
      {review.note && <p className="mt-3 text-xs leading-5 text-muted-foreground">{review.note}</p>}
      <footer className="mt-5 border-t border-border pt-4 text-sm">
        <p className="font-medium">{review.name}</p>
        {byline && <p className="text-muted-foreground">{byline}</p>}
        <p className="mt-1 text-muted-foreground">
          <time dateTime={review.date}>{formatDate(review.date)}</time>
          {project && (
            <>
              {" "}
              on{" "}
              <Link href={`/projects/${project.slug}`} className="text-link hover:underline">
                {project.name}
              </Link>
            </>
          )}
        </p>
      </footer>
      <ReviewEngagement reviewId={review.id} reviewerName={review.name} />
    </article>
  );
}
