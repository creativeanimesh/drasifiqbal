import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/SectionHeading";
import type { Crumb } from "@/lib/seo";
import { cn } from "@/lib/cn";

/** Inner-page header: breadcrumbs, H1, intro and optional portrait. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_10%,#fff_0%,transparent_70%)]"
      />
      <div className={cn("container-page grid items-center gap-12", image && "lg:grid-cols-12")}>
        <div className={cn(image && "lg:col-span-7")}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5 text-ink/30" aria-hidden />
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-ink">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="hover:text-ink">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="hero-fade">
            <Eyebrow className="mt-8">{eyebrow}</Eyebrow>
          </div>
          <div className="hero-fade [animation-delay:60ms]">
            <h1 className="mt-5 font-display text-[2.5rem] leading-[1.04] font-light tracking-[-0.03em] text-ink text-balance sm:text-[3.4rem] lg:text-[4rem]">
              {title}
            </h1>
          </div>
          {intro && (
            <div className="hero-fade [animation-delay:120ms]">
              <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-muted text-pretty">{intro}</p>
            </div>
          )}
          {children && <div className="hero-fade [animation-delay:180ms]">{children}</div>}
        </div>
        {image && (
          <div className="hero-fade [animation-delay:150ms] lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full rounded-b-[28px] bg-sand shadow-lift lg:max-w-none">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 24rem"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
