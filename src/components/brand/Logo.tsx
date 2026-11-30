import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Concept A — "The Joint Line".
 * A bold A divided by one curved gap (the surface where two bones meet in a joint),
 * with a gold kneecap dot resting in the joint. Drawn on a 100×100 grid.
 */
export const MARK_PATHS = {
  outer: "M40.5 7 H59.5 L95 93 H5 Z",
  counter: "M50 25 L28 93 H72 Z",
  band: "M0 69 Q50 45 100 69 L100 86 Q50 63 0 86 Z",
  joint: "M0 69 Q50 45 100 69",
  dot: { cx: 50, cy: 50.5, r: 6.4, ring: 9.2 },
};

export function LogoMark({
  className,
  title = "Dr. Asif Iqbal logo",
  accent = "var(--color-brass)",
}: {
  className?: string;
  title?: string;
  accent?: string;
}) {
  const id = useId().replace(/:/g, "");
  const { outer, counter, band, joint, dot } = MARK_PATHS;
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <path d={counter} fill="#000" />
          <path d={band} fill="#fff" />
          <path d={joint} fill="none" stroke="#000" strokeWidth={3.8} />
          <circle cx={dot.cx} cy={dot.cy} r={dot.ring} fill="#000" />
        </mask>
      </defs>
      <path d={outer} fill="currentColor" mask={`url(#m${id})`} />
      <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill={accent} />
    </svg>
  );
}

export function Logo({
  className,
  tone = "dark",
  showTagline = true,
}: {
  className?: string;
  tone?: "dark" | "light";
  showTagline?: boolean;
}) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("size-10 shrink-0", light ? "text-bone" : "text-ink")} title="" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.32rem] font-medium tracking-[-0.01em]",
            light ? "text-bone" : "text-ink",
          )}
        >
          Dr. Asif Iqbal
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em]",
              light ? "text-brass-soft" : "text-brass",
            )}
          >
            Orthopaedic Surgeon
          </span>
        )}
      </span>
    </span>
  );
}
