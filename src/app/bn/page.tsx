import { ArrowUpRight, Building2, Check, ChevronDown, Clock, MapPin, Phone, Store } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuickActions } from "@/components/sections/QuickActions";
import { SpecialtyArt } from "@/components/illustrations/SpecialtyArt";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { bn, bnLocations } from "@/content/bn";
import { hospital, site, specialties, whatsappLink } from "@/content/site";
import { faqLd } from "@/lib/seo";

const title = `${bn.name} — ${bn.title}, মালদা`;
const description = `${bn.name} (MBBS, MS Ortho) — ${bn.title}। ${hospital.name}, মালদায় OPD ও অপারেশন; মালদা টাউন, সামসী ও চাঁচলে চেম্বার। হাঁটু ও কোমর প্রতিস্থাপন, আর্থ্রোস্কোপি, হাড় ভাঙা ও মেরুদণ্ডের চিকিৎসা। ফোন: ${site.phone.display}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/bn", languages: { "en-IN": "/", "bn-IN": "/bn", "x-default": "/" } },
  openGraph: { type: "website", locale: "bn_IN", url: "/bn", siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};

const h2 = "mt-4 font-display text-[2rem] leading-[1.15] tracking-[-0.01em] text-ink text-balance sm:text-[2.6rem]";

export default function BengaliHome() {
  const wa = whatsappLink(bn.whatsappText);
  const specialtyId = (slug: string) => specialties.find((s) => s.slug === slug)?.id ?? "trauma";

  return (
    <div lang="bn">
      <JsonLd data={faqLd(bn.faqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_10%,#fff_0%,transparent_70%)]" />
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="hero-fade inline-flex flex-wrap items-center gap-x-2 rounded-full border border-ink/10 bg-white/60 px-4 py-1.5 text-[0.85rem] font-medium text-ink/80">
              {bn.degrees} <span className="text-ink/30">·</span> {bn.reg}
            </p>
            <h1 className="hero-fade mt-7 [animation-delay:60ms]">
              <span className="block text-[1.05rem] font-semibold text-pine">
                {bn.name} — {bn.title}
              </span>
              <span className="mt-4 block font-display text-[2.4rem] leading-[1.2] font-light text-ink text-balance sm:text-[3.3rem] lg:text-[3.8rem]">
                {bn.hero.headline}
              </span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[1.08rem] leading-[1.8] text-muted [animation-delay:120ms]">
              {bn.hero.intro}
            </p>
            <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:180ms]">
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-bone transition-colors hover:bg-pine"
              >
                <Phone className="size-4" aria-hidden /> কল করুন: {site.phone.display}
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1f8f5f] px-7 font-semibold text-white"
              >
                <WhatsAppIcon className="size-4.5" /> হোয়াটসঅ্যাপ
              </a>
            </div>
            <p className="hero-fade mt-5 text-sm text-muted [animation-delay:220ms]">
              <Link href="/" hrefLang="en" lang="en" className="font-semibold text-pine underline-offset-4 hover:underline">
                Read in English →
              </Link>
            </p>
          </div>
          <div className="hero-fade lg:col-span-5 [animation-delay:150ms]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full rounded-b-[28px] bg-sand shadow-lift lg:max-w-none">
              <Image
                src="/images/dr-asif-iqbal-white-coat.jpg"
                alt={`${bn.name}, ${bn.title}`}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 24rem"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      <QuickActions
        label="দ্রুত লিংক"
        items={bn.quick.map((q) => ({ ...q, key: q.key as "call" | "locations" | "treatments" | "whatsapp" }))}
        hrefs={{ locations: "/bn#locations", treatments: "/bn#treatments" }}
        whatsappText={bn.whatsappText}
      />

      {/* About */}
      <section id="about" aria-labelledby="bn-about" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand shadow-soft">
              <Image
                src="/images/dr-asif-iqbal-studio-portrait.jpg"
                alt={bn.name}
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Eyebrow>পরিচিতি</Eyebrow>
            <h2 id="bn-about" className={h2}>
              {bn.about.heading}
            </h2>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.85] text-muted">
              {bn.about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bn.about.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-2xl border border-ink/10 bg-paper p-4 text-[0.97rem] text-ink">
                  <Check className="mt-1 size-4 shrink-0 text-pine" aria-hidden /> {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" aria-labelledby="bn-treat" className="scroll-mt-24 border-t border-ink/10 bg-paper py-20 sm:py-24">
        <div className="container-page">
          <Eyebrow>চিকিৎসা</Eyebrow>
          <h2 id="bn-treat" className={h2}>
            হাড়, জয়েন্ট ও মেরুদণ্ডের চিকিৎসা
          </h2>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
            {bn.treatments.map((t) => (
              <StaggerItem key={t.slug} className="flex h-full flex-col rounded-[24px] border border-ink/10 bg-bone p-6 sm:p-7">
                <span className="grid size-14 place-items-center rounded-full bg-ink text-bone">
                  <SpecialtyArt id={specialtyId(t.slug)} className="size-10" />
                </span>
                <h3 className="mt-5 font-display text-[1.5rem] leading-snug text-ink">{t.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-[1.8] text-muted">{t.body}</p>
                <ul className="mt-4 space-y-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[0.95rem] text-ink">
                      <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/treatments/${t.slug}`}
                  hrefLang="en"
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-pine hover:underline"
                >
                  বিস্তারিত (ইংরেজিতে) <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Hospital + chambers */}
      <section id="locations" aria-labelledby="bn-loc" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-page">
          <Eyebrow>চেম্বার ও সময়সূচি</Eyebrow>
          <h2 id="bn-loc" className={h2}>
            কোথায়, কবে দেখাবেন
          </h2>
          <p className="mt-4 max-w-2xl text-[1.03rem] leading-[1.8] text-muted">
            নিচের দিন ও সময় দেখে কল বা হোয়াটসঅ্যাপ করে সিরিয়াল বুক করুন। ছুটির দিনে সময় বদলাতে পারে — যাওয়ার আগে ফোন করে নিশ্চিত করুন।
          </p>

          <Reveal className="mt-10">
            <div className="grid gap-6 rounded-[28px] bg-ink p-7 text-bone sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-brass-soft">
                  <Building2 className="size-4" aria-hidden /> {bn.hospital.label}
                </p>
                <h3 className="mt-3 font-display text-[1.9rem] leading-tight sm:text-[2.3rem]">{hospital.name}, মালদা</h3>
                <p className="mt-3 max-w-xl leading-[1.8] text-bone/75">{bn.hospital.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {bn.hospital.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[0.85rem] text-bone/85">
                      <Check className="size-3.5 text-brass-soft" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-bone px-6 text-sm font-semibold text-ink lg:w-auto"
                >
                  <Phone className="size-4" aria-hidden /> OPD / অপারেশন বুক করুন
                </a>
                <a
                  href={hospital.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-bone lg:w-auto"
                >
                  dmrmercy.com <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>

          <Stagger as="ul" className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {bnLocations.map((l) => (
              <StaggerItem as="li" key={l.slug} className="flex flex-col rounded-[24px] border border-ink/10 bg-paper p-6">
                <h3 className="flex items-center gap-2 font-display text-[1.7rem] text-ink">
                  <MapPin className="size-5 text-brass" aria-hidden /> {l.town}
                </h3>
                {l.byCall && (
                  <p className="mt-5 rounded-xl bg-bone p-3.5">
                    <span className="block font-semibold text-ink">সময় নির্দিষ্ট নয়</span>
                    <span className="mt-1 flex items-center gap-1.5 text-[0.95rem] text-muted">
                      <Clock className="size-4 text-pine" aria-hidden /> আসার আগে ফোন করে সময় জেনে নিন
                    </span>
                  </p>
                )}
                <ul className="mt-5 space-y-3">
                  {l.sessions.map((s) => (
                    <li key={s.days + s.time} className="rounded-xl bg-bone p-3.5">
                      <p className="font-semibold text-ink">{s.days}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-[0.95rem] text-muted">
                        <Clock className="size-4 text-pine" aria-hidden /> {s.time}
                      </p>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-3 border-t border-ink/10 pt-5">
                  {l.chambers.map((c) => (
                    <li key={c.name} className="flex gap-2.5">
                      <Store className="mt-1 size-4 shrink-0 text-pine" aria-hidden />
                      <span>
                        <span lang="en" className="block text-[0.93rem] font-semibold text-ink">
                          {c.name}
                        </span>
                        <span className="block text-[0.88rem] text-muted">{c.address}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-bone transition-colors hover:bg-pine"
                >
                  <Phone className="size-4" aria-hidden /> {l.town}-এ বুক করুন
                </a>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[24px] border border-ink/10 bg-paper p-6 sm:p-8">
              <h3 className="font-display text-[1.6rem] text-ink">দেখাতে আসার আগে</h3>
              <ul className="mt-5 space-y-3">
                {bn.beforeVisit.map((b) => (
                  <li key={b} className="flex gap-3 leading-[1.75] text-ink/85">
                    <Check className="mt-1.5 size-4 shrink-0 text-brass" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] bg-brass-soft/60 p-6 leading-[1.8] text-ink/85 sm:p-8">
              <h3 className="font-display text-[1.6rem] text-ink">জরুরি অবস্থায়</h3>
              <p className="mt-4">{bn.faqs[bn.faqs.length - 1].a}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="bn-faq" className="scroll-mt-24 border-t border-ink/10 bg-paper py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>প্রশ্নোত্তর</Eyebrow>
            <h2 id="bn-faq" className={h2}>
              সাধারণ প্রশ্ন
            </h2>
          </div>
          <div className="divide-y divide-ink/10 rounded-[24px] border border-ink/10 bg-bone lg:col-span-8">
            {bn.faqs.map((f) => (
              <details key={f.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[1.05rem] font-semibold text-ink">
                  {f.q}
                  <ChevronDown className="mt-1 size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 leading-[1.85] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="bn-contact" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-page">
          <div className="rounded-[32px] bg-pine p-8 text-bone sm:p-12">
            <h2 id="bn-contact" className="font-display text-[2rem] leading-[1.2] text-balance sm:text-[2.6rem]">
              অ্যাপয়েন্টমেন্ট নিতে যোগাযোগ করুন
            </h2>
            <p className="mt-4 max-w-xl leading-[1.8] text-bone/75">
              কল বা হোয়াটসঅ্যাপ করুন — চেম্বার ও দিন বেছে নিতে সাহায্য করা হবে। বাংলা, ইংরেজি ও হিন্দিতে কথা বলতে পারেন।
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-bone px-7 font-semibold text-ink"
              >
                <Phone className="size-4" aria-hidden /> {site.phone.display}
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1f8f5f] px-7 font-semibold text-white"
              >
                <WhatsAppIcon className="size-4.5" /> হোয়াটসঅ্যাপে মেসেজ করুন
              </a>
            </div>
            <ProfileLinks lang="bn" tone="dark" className="mt-5" />
          </div>
        </div>
      </section>
    </div>
  );
}
