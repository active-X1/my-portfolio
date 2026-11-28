import { cn } from "@/lib/utils";

const CIRCUMFERENCE = 2 * Math.PI * 9.5;

/** WhatsApp-style "delivered" grey ticks. Uses the theme's muted text colour so it works on both themes. */
const TICK_COLOR = "hsl(var(--muted-foreground))";

/**
 * Completion indicator in the style of message ticks. Finished projects get two small ticks and no text
 * (the label is still announced to screen readers). Projects still in progress get a clock-style ring
 * filled to the completed share, with the percentage on larger screens.
 */
export function ProjectProgress({
  percent = 100,
  size = "sm",
  label = "always",
  className,
}: {
  percent?: number;
  size?: "sm" | "lg";
  /** For unfinished projects: "sm" hides the percentage on phones to keep cards compact. */
  label?: "always" | "sm" | "none";
  className?: string;
}) {
  const complete = percent >= 100;
  const text = complete ? "Complete" : `${Math.round(percent)}% complete`;
  const labelClass = label === "sm" ? "hidden sm:inline" : "";

  if (complete) {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <svg
          viewBox="0 0 18 12"
          role="img"
          aria-label={text}
          className={size === "lg" ? "h-4 w-6" : "h-3 w-[18px] sm:h-3.5 sm:w-[21px]"}
          fill="none"
          stroke={TICK_COLOR}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 6.8 4.6 10.4 11.4 2.2" />
          <path d="M6.6 9.8 7.4 10.4 16.6 2.2" />
        </svg>
      </span>
    );
  }

  const dim = size === "lg" ? "h-6 w-6" : "h-4 w-4 sm:h-5 sm:w-5";
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <svg viewBox="0 0 24 24" role="img" aria-label={text} className={cn("shrink-0", dim)}>
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
        <circle
          cx="12"
          cy="12"
          r="9.5"
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${(CIRCUMFERENCE * percent) / 100} ${CIRCUMFERENCE}`}
          transform="rotate(-90 12 12)"
        />
        <g stroke="hsl(var(--muted-foreground))" strokeWidth="1.6" strokeLinecap="round">
          <line x1="12" y1="12" x2="12" y2="7.5" />
          <line x1="12" y1="12" x2="15.2" y2="12" />
        </g>
      </svg>
      {label !== "none" && (
        <span aria-hidden="true" className={cn("text-xs font-medium text-muted-foreground", labelClass)}>
          {Math.round(percent)}%
        </span>
      )}
    </span>
  );
}
