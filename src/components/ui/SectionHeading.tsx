import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em]",
        tone === "light" ? "text-brass-soft/80" : "text-pine",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-8", tone === "light" ? "bg-brass/70" : "bg-brass")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-2xl", className)}>
      <Reveal>
        <Eyebrow tone={tone} className={cn(center && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          id={id}
          className={cn(
            "mt-5 font-display text-[2.1rem] leading-[1.08] font-normal tracking-[-0.02em] text-balance sm:text-[2.6rem] lg:text-[3.1rem]",
            tone === "light" ? "text-bone" : "text-ink",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-5 text-[1.05rem] leading-relaxed text-pretty",
              tone === "light" ? "text-bone/70" : "text-muted",
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
