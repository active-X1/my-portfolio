import type { LanguageShare } from "@/types";
import { formatPercent } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * One distinct colour per language segment, in listed order. The first uses the theme accent so the bars
 * stay part of the site's identity; the rest are fixed hues that read well on both themes.
 * GitHub's catch-all "Other" is always neutral grey.
 */
const segmentColors = [
  "hsl(var(--accent))",
  "hsl(172 52% 42%)",
  "hsl(212 78% 60%)",
  "hsl(330 68% 62%)",
  "hsl(268 58% 66%)",
];
const otherColor = "hsl(var(--muted-foreground) / 0.55)";

function segmentColor(share: LanguageShare, index: number): string {
  return share.name === "Other" ? otherColor : segmentColors[index % segmentColors.length];
}

const explanation =
  "These percentages are the share of code in the repository by language, as reported by GitHub. They describe the codebase, not my proficiency in any language, and they are separate from the technology stack above.";

function summaryLabel(stats: LanguageShare[]) {
  return `GitHub language statistics: ${stats.map((s) => `${s.name} ${formatPercent(s.percent)}`).join(", ")}`;
}

function Bar({ stats, className }: { stats: LanguageShare[]; className: string }) {
  return (
    <div role="img" aria-label={summaryLabel(stats)} className={cn("flex gap-px overflow-hidden rounded-full bg-muted", className)}>
      {stats.map((s, i) => (
        <span
          key={s.name}
          className="h-full min-w-[2px]"
          style={{ width: `${s.percent}%`, backgroundColor: segmentColor(s, i) }}
        />
      ))}
    </div>
  );
}

/**
 * Compact segmented bar for cards, with a one-line legend of language names and percentages.
 * The legend never wraps: items that do not fit are clipped, and the bar above still shows every segment.
 */
export function LanguageStatsCompact({ stats, className }: { stats?: LanguageShare[]; className?: string }) {
  if (!stats || stats.length === 0) {
    return <p className={cn("text-[11px] text-muted-foreground", className)}>No language statistics</p>;
  }
  return (
    <div className={className}>
      <Bar stats={stats} className="h-1.5" />
      <ul aria-hidden="true" className="mt-1.5 flex h-4 flex-wrap gap-x-2.5 overflow-hidden text-[11px] leading-4 text-muted-foreground">
        {stats.map((s, i) => (
          <li key={s.name} className="inline-flex items-center gap-1 whitespace-nowrap">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: segmentColor(s, i) }} />
            {s.name} <span className="tabular-nums">{formatPercent(s.percent)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full distribution with one labelled row per language, for project pages. */
export function LanguageStatsFull({ stats, className }: { stats?: LanguageShare[]; className?: string }) {
  if (!stats || stats.length === 0) {
    return <p className={cn("text-sm text-muted-foreground", className)}>Language statistics are not available for this repository.</p>;
  }
  return (
    <div className={className}>
      <Bar stats={stats} className="h-2.5" />
      <ul className="mt-4 space-y-2.5">
        {stats.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: segmentColor(s, i) }} aria-hidden="true" />
            <span>{s.name}</span>
            <span className="tabular-nums text-muted-foreground">{formatPercent(s.percent)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">{explanation}</p>
    </div>
  );
}
