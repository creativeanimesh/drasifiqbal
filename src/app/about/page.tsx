import { Check, Languages, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { affiliation, membership, site, specialties } from "@/content/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const path = "/about";
const description =
  "About Dr. Md Asif Iqbal, MBBS (WBUHS), MS Orthopaedics (Delhi): Consultant Orthopaedic Surgeon at Malda Medical College & Hospital, member of WBOA, specialising in trauma, arthroscopy, joint replacement and spine care.";

export const metadata = pageMetadata({
  title: "About Dr. Asif Iqbal — Orthopaedic Surgeon, Malda",
  description,
  path,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path }])} />
      <PageHero
        crumbs={[{ name: "About", path }]}
        eyebrow="About the doctor"
        title={
          <>
            {site.fullName}, <span className="italic text-pine">Orthopaedic Surgeon</span>
          </>
        }
        intro={`${site.degrees}. ${site.title} attached to ${affiliation.institution}, consulting in Malda, Samsi and Chanchal.`}
        image="/images/dr-asif-iqbal-studio-portrait.jpg"
        imageAlt="Portrait of Dr. Md Asif Iqbal, Consultant Orthopaedic Surgeon"
      />

      <Credentials />

      <section aria-labelledby="bio-heading" className="py-24 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Profile</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="bio-heading"
                className="mt-5 font-display text-[2.1rem] leading-[1.08] tracking-[-0.02em] text-balance sm:text-[2.6rem]"
              >
                A surgeon&rsquo;s precision, <span className="italic text-pine">a physician&rsquo;s patience.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-muted text-pretty">
                <p>
                  <strong className="font-semibold text-ink">{site.fullName}</strong> ({site.degreesShort}) is a
                  Consultant Orthopaedic Surgeon attached to {affiliation.institution} as {affiliation.role} in the{" "}
                  {affiliation.department}, and a member of the {membership.name} ({membership.short}).
                </p>
                <p>
                  He completed his MBBS from the West Bengal University of Health Sciences (WBUHS) and his post-graduate
                  MS in Orthopaedics in Delhi. Specialising in{" "}
                  {specialties.map((s) => s.title.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}, he provides
                  evidence-based surgical and non-surgical orthopaedic treatment across Malda, Samsi and Chanchal.
                </p>
                <p>
                  His aim is simple: give every patient a clear diagnosis, explain the options honestly, and plan
                  treatment around getting them back to the life they enjoy.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, text: `Member, ${membership.name}` },
                  { icon: MapPin, text: "Consults in Malda, Samsi & Chanchal" },
                  { icon: Languages, text: `Speaks ${site.languages.join(", ")}` },
                  { icon: Check, text: "Surgical and non-surgical care" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper p-4 text-[0.95rem] text-ink">
                    <Icon className="size-5 shrink-0 text-brass" aria-hidden />
                    {text}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand shadow-soft">
              <Image
                src="/images/dr-asif-iqbal-hospital.jpg"
                alt="Dr. Asif Iqbal walking through a hospital corridor"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover object-[50%_25%]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <Experience />
      <WhyChoose />
      <div className="pt-24">
        <CtaBand />
      </div>
    </>
  );
}
