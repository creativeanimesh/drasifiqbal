import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SpecialtyArt } from "@/components/illustrations/SpecialtyArt";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { BY_CALL_TEXT, locations, site, specialties, specialtyBySlug } from "@/content/site";
import { breadcrumbLd, faqLd, medicalPageLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/treatments/${s.slug}` });
}

export default function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" aria-busy="true" />}>
      <TreatmentPageContent params={params} />
    </Suspense>
  );
}

async function TreatmentPageContent({ params }: { params: PageProps<"/treatments/[slug]">["params"] }) {
  const { slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) notFound();
  const path = `/treatments/${s.slug}`;
  const others = specialties.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Treatments", path: "/treatments" },
            { name: s.title, path },
          ]),
          medicalPageLd({ name: s.seoTitle, description: s.seoDescription, path, about: s.title }),
          faqLd(s.faqs),
        ]}
      />
      <PageHero
        crumbs={[
          { name: "Treatments", path: "/treatments" },
          { name: s.title, path },
        ]}
        eyebrow={s.kicker}
        title={
          <>
            {s.title} <span className="italic text-pine">in Malda</span>
          </>
        }
        intro={s.description}
        image={s.image}
        imageAlt={s.imageAlt}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {s.focus.map((f) => (
            <span key={f} className="rounded-full border border-ink/12 bg-white/70 px-3 py-1.5 text-[0.82rem] font-medium text-ink">
              {f}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Overview + conditions */}
      <section aria-labelledby="overview-heading" className="border-t border-ink/10 bg-paper py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <h2 id="overview-heading" className="mt-5 font-display text-[2rem] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2.5rem]">
                About {s.title.toLowerCase()}
              </h2>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-muted text-pretty">{s.overview}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-[24px] border border-ink/10 bg-bone p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="grid size-16 place-items-center rounded-full bg-ink text-bone">
                  <SpecialtyArt id={s.id} className="size-11" />
                </span>
                <h3 className="font-display text-[1.35rem] tracking-[-0.01em] text-ink">Conditions treated</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {s.conditions.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.97rem] leading-snug text-ink">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-pine" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* When to see a doctor */}
      <section aria-labelledby="when-heading" className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>When to see an orthopaedic surgeon</Eyebrow>
            <h2 id="when-heading" className="mt-5 font-display text-[2rem] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2.5rem]">
              Signs you should <span className="italic text-pine">get it checked.</span>
            </h2>
            <p className="mt-6 rounded-2xl bg-brass-soft/60 p-5 text-sm leading-relaxed text-ink/80">
              <AlertTriangle className="mr-1.5 inline size-4 -translate-y-px text-brass" aria-hidden />
              For severe injuries, heavy bleeding or sudden loss of sensation, go to the nearest hospital emergency
              department immediately.
            </p>
          </Reveal>
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {s.whenToSee.map((w) => (
              <StaggerItem as="li" key={w} className="rounded-2xl border border-ink/10 bg-paper p-5 text-[0.98rem] leading-relaxed text-ink">
                {w}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-heading" className="bg-ink py-20 text-bone sm:py-24">
        <div className="container-page">
          <Reveal>
            <Eyebrow tone="light">How care works</Eyebrow>
            <h2 id="approach-heading" className="mt-5 max-w-2xl font-display text-[2rem] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2.5rem]">
              From diagnosis <span className="italic text-brass-soft">to recovery.</span>
            </h2>
          </Reveal>
          <Stagger as="ol" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {s.approach.map((a, i) => (
              <StaggerItem as="li" key={a.title} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6">
                <span className="font-display text-sm text-brass">Step {i + 1}</span>
                <h3 className="mt-3 font-display text-[1.3rem] leading-snug tracking-[-0.01em]">{a.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-bone/65">{a.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 max-w-3xl text-[0.82rem] leading-relaxed text-bone/45">
            This page is for general information and is not a substitute for a personal consultation. Treatment is
            recommended only after examination and the relevant investigations.
          </p>
        </div>
      </section>

      {/* FAQs + locations */}
      <section aria-labelledby="faq-heading" className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Common questions</Eyebrow>
              <h2 id="faq-heading" className="mt-5 mb-8 font-display text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">
                {s.title}: FAQs
              </h2>
            </Reveal>
            <FaqList faqs={s.faqs} />
          </div>
          <aside className="space-y-4 lg:col-span-5">
            <Reveal>
              <div className="rounded-[24px] border border-ink/10 bg-paper p-6">
                <h2 className="font-display text-[1.35rem] text-ink">Where to consult</h2>
                <ul className="mt-4 divide-y divide-ink/10">
                  {locations.map((l) => (
                    <li key={l.slug}>
                      <Link href={`/locations/${l.slug}`} className="group flex items-center justify-between py-3 text-[0.97rem] text-ink hover:text-pine">
                        <span>
                          <span className="font-semibold">{l.town}</span>
                          <span className="block text-sm text-muted">
                            {l.byCall ? BY_CALL_TEXT : l.sessions.map((x) => `${x.days.join(", ")} · ${x.time}`).join(" | ")}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted">Appointments: {site.phone.display}</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="rounded-[24px] border border-ink/10 bg-paper p-6">
                <h2 className="font-display text-[1.35rem] text-ink">Other treatments</h2>
                <ul className="mt-4 space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/treatments/${o.slug}`} className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.97rem] text-ink hover:bg-bone">
                        {o.title}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <CtaBand title={`Consult Dr. Asif Iqbal for ${s.title.toLowerCase()}`} />
    </>
  );
}
