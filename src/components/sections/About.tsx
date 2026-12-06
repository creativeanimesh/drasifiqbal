import { ArrowRight, Check, Languages } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { hospital, membership, site } from "@/content/site";

const highlights = [
  "MS Orthopaedics (Delhi) and MBBS (WBUHS)",
  `${hospital.role}, ${hospital.name}, ${hospital.town}`,
  `WBMC Reg. No. ${site.wbmcRegistration}`,
  `Member, ${membership.name} (${membership.short})`,
  "Trauma, arthroscopy, arthroplasty and spine care",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-28 lg:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Imagery */}
        <div className="relative lg:col-span-5 lg:self-start">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand shadow-soft md:aspect-[16/11] lg:aspect-[4/5]">
              <Image
                src="/images/dr-asif-iqbal-knee-consultation.jpg"
                alt="Dr. Asif Iqbal explaining a knee joint model during a consultation"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="absolute -bottom-8 left-5 right-5 sm:left-auto sm:-right-6 sm:w-72">
            <div className="rounded-2xl border border-ink/10 bg-paper/95 p-5 shadow-lift backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-brass-soft text-brass">
                  <Languages className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted">Consults in</p>
                  <p className="font-semibold text-ink">{site.languages.join(" · ")}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <Eyebrow>About the doctor</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="about-heading"
              className="mt-5 font-display text-[2.1rem] leading-[1.08] tracking-[-0.02em] text-balance sm:text-[2.6rem] lg:text-[3.1rem]"
            >
              A surgeon&rsquo;s precision, <span className="italic text-pine">a physician&rsquo;s patience.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-muted text-pretty">
              <p>
                <strong className="font-semibold text-ink">{site.fullName}</strong> ({site.degreesShort}) is a
                Joint Replacement &amp; Arthroscopic Surgeon and full-time {hospital.role} at {hospital.name},{" "}
                {hospital.town}. He is a member of the {membership.name} ({membership.short}).
              </p>
              <p>
                Specialising in trauma, arthroscopy, arthroplasty and spine care, he provides evidence-based
                surgical and non-surgical orthopaedic treatment across Malda, Samsi and Chanchal — so patients
                can receive specialist bone and joint care without travelling far from home.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[0.95rem] leading-snug text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-pine text-bone">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <figure className="mt-12 border-l-2 border-brass pl-6">
              <blockquote className="font-display text-[1.45rem] leading-snug tracking-[-0.01em] text-ink italic sm:text-[1.6rem]">
                &ldquo;Every patient deserves a clear diagnosis, an honest explanation of their options — surgical
                or not — and care that helps them return to the life they enjoy.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-muted">
                Care philosophy · {site.name}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.28}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 text-[0.97rem] font-semibold text-pine hover:text-ink"
            >
              Read Dr. Iqbal&rsquo;s full profile
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
