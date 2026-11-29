import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SpecialtyArt } from "@/components/illustrations/SpecialtyArt";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { specialties } from "@/content/site";

export function Specializations() {
  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="relative overflow-hidden bg-ink py-24 text-bone sm:py-28 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,rgb(43_122_116/0.28),transparent_70%)]"
      />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="treatments-heading"
            tone="light"
            eyebrow="Specialisations & treatments"
            title={
              <>
                Focused expertise for <span className="italic text-brass-soft">bones, joints & spine.</span>
              </>
            }
            intro="Four areas of orthopaedic practice — each approached with careful diagnosis, a clear explanation of your options, and treatment planned around your recovery."
          />
          <Reveal delay={0.15}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-[0.95rem] font-semibold text-bone/90 transition-colors hover:text-white"
            >
              Discuss your condition
              <span className="grid size-8 place-items-center rounded-full border border-bone/25 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" stagger={0.1}>
          {specialties.map((s, i) => (
            <StaggerItem
              as="article"
              key={s.id}
              className="group relative flex flex-col rounded-[26px] border border-white/10 bg-white/[0.03] p-6 transition-[background-color,border-color,transform] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.06] sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-sm text-bone/40">0{i + 1}</span>
                <span className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-brass">
                  {s.kicker}
                </span>
              </div>
              <div className="my-8 grid place-items-center">
                <div className="relative grid size-36 place-items-center rounded-full bg-gradient-to-b from-white/[0.07] to-transparent ring-1 ring-white/10 transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]">
                  <SpecialtyArt id={s.id} className="size-28 text-bone/85" />
                </div>
              </div>
              <h3 className="font-display text-[1.55rem] leading-tight tracking-[-0.01em]">
                <Link href={`/treatments/${s.slug}`} className="after:absolute after:inset-0 after:rounded-[26px]">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-3 mb-2 text-[0.95rem] leading-relaxed text-bone/65 text-pretty">{s.description}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label={`${s.title} focus areas`}>
                {s.focus.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-white/12 px-2.5 py-1 text-[0.75rem] font-medium text-bone/75"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-soft">
                Learn more
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl text-[0.82rem] leading-relaxed text-bone/45">
            Information on this page is for general awareness only and is not a substitute for a personal
            medical consultation. Treatment is recommended only after clinical examination and relevant
            investigations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
