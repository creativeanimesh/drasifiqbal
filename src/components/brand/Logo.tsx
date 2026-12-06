import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Logo v2 (client-final, Dec 2026): white femur + gold spine + gold runner inside two gold rings.
 * The primary mark has a white femur, so it is for dark backgrounds only.
 * On light backgrounds use the "light" mark (same design, femur in navy).
 * Source + print files: G Way client folder → dr-asif-iqbal/assets/logo/.
 */
export function LogoMark({
  className,
  title = "Dr. Asif Iqbal logo",
  onDark = false,
  priority = false,
}: {
  className?: string;
  title?: string;
  /** true = white-femur mark for navy/dark backgrounds; false = navy-femur mark for light backgrounds */
  onDark?: boolean;
  priority?: boolean;
}) {
  return (
    <Image
      src={onDark ? "/brand/logo-mark.webp" : "/brand/logo-mark-light.webp"}
      alt={title}
      aria-hidden={title ? undefined : true}
      width={96}
      height={96}
      sizes="48px"
      priority={priority}
      className={cn("object-contain", className)}
    />
  );
}

export function Logo({
  className,
  tone = "dark",
  showTagline = true,
  taglineClassName,
}: {
  className?: string;
  tone?: "dark" | "light";
  showTagline?: boolean;
  /** Extra classes for the tagline, e.g. to hide it at breakpoints where the header is crowded. */
  taglineClassName?: string;
}) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-12 shrink-0" title="" onDark={light} priority={!light} />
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
              "mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] whitespace-nowrap",
              light ? "text-brass-soft" : "text-brass",
              taglineClassName,
            )}
          >
            {site.titleShort}
          </span>
        )}
      </span>
    </span>
  );
}
