import { ArrowRight, CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { SpecialtyArt } from "@/components/illustrations/SpecialtyArt";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { hospital, locationBySlug, locations, site, specialties, whatsappLink } from "@/content/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const DAY_NAMES: Record<string, string> = {
  Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday",
};

/** "5:00 PM " -> "17:00" */
function to24(t: string) {
  const m = t.trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return t.trim();
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

const sessionText = (days: string[], time: string) => `${days.map((d) => DAY_NAMES[d]).join(", ")}: ${time}`;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) return {};
  return pageMetadata({
    title: `Orthopaedic Doctor in ${l.town} — Dr. Asif Iqbal`,
    description: `Consult Dr. Asif Iqbal, MS Orthopaedics, in ${l.town}, ${l.district} district. ${l.byCall ? "Timings vary, please call to confirm before visiting" : l.sessions
      .map((s) => sessionText(s.days, s.time))
      .join("; ")}. Fractures, sports injuries, joint replacement and spine care. Call ${site.phone.display}.`,
    path: `/locations/${l.slug}`,
    absoluteTitle: true,
  });
}

export default function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" aria-busy="true" />}>
      <LocationPageContent params={params} />
    </Suspense>
  );
}

async function LocationPageContent({ params }: { params: PageProps<"/locations/[slug]">["params"] }) {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) notFound();
  const path = `/locations/${l.slug}`;
  const others = locations.filter((o) => o.slug !== l.slug);

  const clinicLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${site.name} — Orthopaedic consultation, ${l.town}`,
    url: `${site.url}${path}`,
    telephone: site.phone.tel,
    medicalSpecialty: "Orthopedic",
    address: { "@type": "PostalAddress", streetAddress: l.chambers.map((c) => `${c.name}, ${c.address}`).join("; "), addressLocality: l.town, addressRegion: "West Bengal", addressCountry: "IN" },
    employee: { "@id": `${site.url}/#doctor` },
    openingHoursSpecification: l.sessions.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: s.days.map((d) => `https://schema.org/${DAY_NAMES[d]}`),
      opens: to24(s.time.split("–")[0]),
      closes: to24(s.time.split("–")[1]),
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Locations", path: "/locations" },
            { name: l.town, path },
          ]),
          clinicLd,
        ]}
      />
      <PageHero
        crumbs={[
          { name: "Locations", path: "/locations" },
          { name: l.town, path },
        ]}
        eyebrow={`Orthopaedic consultation · ${l.town}`}
        title={
          <>
            Orthopaedic doctor <span className="italic text-pine">in {l.town}.</span>
          </>
        }
        intro={`Dr. Asif Iqbal, ${site.degreesShort}, ${site.title}, consults in ${l.town}${l.byCall ? "" : " every week"} for fractures, sports injuries, joint pain and spine problems.`}
        image="/images/dr-asif-iqbal-white-coat.jpg"
        imageAlt={`Dr. Asif Iqbal, orthopaedic doctor consulting in ${l.town}`}
      />

      <section aria-labelledby="timings-heading" className="border-t border-ink/10 bg-paper py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Consultation timings</Eyebrow>
            <h2 id="timings-heading" className="mt-5 font-display text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">
              When Dr. Iqbal is in <span className="italic text-pine">{l.town}</span>
            </h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-muted">
              Call or WhatsApp before you travel. {l.byCall ? "Timings here vary, so please ask for the day and time." : "Timings may change on holidays."}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-bone transition-colors hover:bg-pine"
              >
                <Phone className="size-4" aria-hidden /> {site.phone.display}
              </a>
              <a
                href={whatsappLink(`Hello Dr. Asif Iqbal, I would like to book an appointment in ${l.town}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#1f8f5f] px-6 py-3.5 font-semibold text-white"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
          <Stagger className="grid gap-4 lg:col-span-7">
            {l.byCall && (
              <StaggerItem className="rounded-[24px] border border-ink/10 bg-bone p-6 sm:p-7">
                <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass">
                  <CalendarDays className="size-4" aria-hidden /> OPD timing
                </p>
                <p className="mt-3 font-display text-[1.6rem] leading-tight text-ink">Timings vary</p>
                <p className="mt-2 flex items-center gap-2 text-[1.05rem] text-muted">
                  <Clock className="size-4 text-pine" aria-hidden /> Please call {site.phone.display} to confirm before visiting.
                </p>
              </StaggerItem>
            )}
            {l.sessions.map((s) => (
              <StaggerItem key={s.days.join() + s.time} className="rounded-[24px] border border-ink/10 bg-bone p-6 sm:p-7">
                <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass">
                  <CalendarDays className="size-4" aria-hidden /> Weekly OPD
                </p>
                <p className="mt-3 font-display text-[1.6rem] leading-tight text-ink">
                  {s.days.map((d) => DAY_NAMES[d]).join(", ")}
                </p>
                <p className="mt-2 flex items-center gap-2 text-[1.05rem] text-muted">
                  <Clock className="size-4 text-pine" aria-hidden /> {s.time}
                </p>
              </StaggerItem>
            ))}
            {l.chambers.map((c) => (
              <StaggerItem key={c.name} className="flex items-start gap-3 rounded-[24px] border border-ink/10 p-6">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden />
                <span>
                  <span className="block font-semibold text-ink">{c.name}</span>
                  <span className="block text-[0.95rem] text-muted">{c.address}</span>
                </span>
              </StaggerItem>
            ))}
            <StaggerItem className="rounded-[24px] border border-dashed border-ink/20 p-6 text-[0.95rem] text-muted">
              Need surgery? Planned and emergency operations are done at{" "}
              <a href={hospital.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine underline-offset-4 hover:underline">
                {hospital.name}, {hospital.town}
              </a>
              , with follow-up back at your nearest chamber.
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="loc-treat-heading" className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <Eyebrow>Treatments available in {l.town}</Eyebrow>
            <h2 id="loc-treat-heading" className="mt-5 max-w-2xl font-display text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">
              Bone, joint &amp; spine care, <span className="italic text-pine">close to home.</span>
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  href={`/treatments/${s.slug}`}
                  className="group flex h-full flex-col rounded-[22px] border border-ink/10 bg-paper p-6 transition-shadow hover:shadow-lift"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-ink text-bone">
                    <SpecialtyArt id={s.id} className="size-10" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.3rem] leading-snug text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.05}>
            <div className="mt-14 flex flex-wrap items-center gap-3 text-[0.97rem] text-muted">
              Also consulting in:
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/locations/${o.slug}`}
                  className="rounded-full border border-ink/15 px-4 py-2 font-semibold text-ink transition-colors hover:border-ink/40"
                >
                  {o.town}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title={`Book your consultation in ${l.town}`} />
    </>
  );
}
