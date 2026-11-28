import { cn } from "@/lib/utils";

export function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.8l2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.0l-5.56 2.92 1.06-6.2L3 9.33l6.22-.9L12 2.8z"
        fill={filled ? "hsl(var(--accent))" : "none"}
        stroke={filled ? "hsl(var(--accent))" : "hsl(var(--muted-foreground))"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STAR_PATH = "M12 2.8l2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.0l-5.56 2.92 1.06-6.2L3 9.33l6.22-.9L12 2.8z";

/** One solid star filled from the left by `fill` (0 to 1), so 4.5 shows four and a half stars. */
function SolidStar({ fill }: { fill: number }) {
  const pct = Math.round(Math.min(1, Math.max(0, fill)) * 100);
  return (
    <span className="relative inline-block h-5 w-5">
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={STAR_PATH} fill="hsl(var(--muted-foreground) / 0.35)" stroke="hsl(var(--muted-foreground) / 0.35)" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }} aria-hidden="true">
        <path d={STAR_PATH} fill="hsl(var(--accent))" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Read-only rating in the style of app-store ratings: solid stars, partly filled for halves, plus the value, e.g. "4.5/5". */
export function StarRating({ rating, className }: { rating: number; className?: string }) {
  const value = Math.min(5, Math.max(0, rating));
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <SolidStar key={i} fill={value - i} />
        ))}
      </span>
      <span className="text-sm font-medium tabular-nums">{rating}/5</span>
    </div>
  );
}
