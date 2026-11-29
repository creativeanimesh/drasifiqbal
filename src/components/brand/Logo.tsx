import { cn } from "@/lib/cn";

/**
 * The "A·I" monogram.
 * - A slanted stroke with its crossbar forms the "A"; the upright is the "I".
 * - The "I" is two bone segments articulating at a brass node — the joint,
 *   the heart of orthopaedics. The crossbar reaches toward it: care meeting motion.
 */
export function LogoMark({
  className,
  title = "Dr. Asif Iqbal monogram",
  accent = "var(--color-brass)",
}: {
  className?: string;
  title?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <g transform="translate(1.2 0)">
        <g stroke="currentColor" strokeWidth={3.6} strokeLinecap="round">
          <path d="M10 41 L27 7" />
          <path d="M34 7 V20.5" />
          <path d="M34 34.5 V41" />
          <path d="M17.6 27.5 H27.6" strokeWidth={2.4} />
        </g>
        <circle cx="34" cy="27.5" r="3.6" fill={accent} />
      </g>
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
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "grid size-11 place-items-center rounded-full border transition-colors",
          light ? "border-white/20 text-bone" : "border-ink/15 text-ink",
        )}
      >
        <LogoMark className="size-7" />
      </span>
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
              light ? "text-bone/60" : "text-muted",
            )}
          >
            Orthopaedic Surgeon
          </span>
        )}
      </span>
    </span>
  );
}
