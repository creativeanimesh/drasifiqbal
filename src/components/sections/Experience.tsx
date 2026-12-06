import { Award, BriefcaseMedical, GraduationCap, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements, education, hospital, membership, pastExperience, site } from "@/content/site";
import { cn } from "@/lib/cn";

function Pending({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-ink/25 px-2.5 py-0.5 text-[0.75rem] font-medium text-muted italic">
      {children}
    </span>
  );
}

type Entry = {
  icon: React.ElementType;
  group: string;
  title: string;
  org: string;
  meta?: React.ReactNode;
};

const entries: Entry[] = [
  ...education.map((e) => ({
    icon: GraduationCap,
    group: "Education",
    title: `${e.degree} — ${e.field}`,
    org: e.awardedBy,
    meta: e.details ?? <Pending>Institution &amp; year to be updated</Pending>,
  })),
  {
    icon: BriefcaseMedical,
    group: "Hospital practice",
    title: `${hospital.role} — ${hospital.name}`,
    org: hospital.summary,
  },
  {
    icon: BriefcaseMedical,
    group: "Hospital practice",
    title: `Former clinical experience — ${pastExperience.institution}`,
    org: pastExperience.department,
  },
  {
    icon: ShieldCheck,
    group: "Professional membership",
    title: membership.name,
    org: membership.short,
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-24 sm:py-28 lg:py-36">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience & qualifications"
            title={
              <>
                Trained in Delhi. <span className="italic text-pine">Serving Malda.</span>
              </>
            }
            intro="Post-graduate orthopaedic training in Delhi, hands-on experience at a busy medical college hospital, and now a full-time surgical practice at DMR Mercy Hospital, Malda."
          />

          <Stagger as="ol" className="relative mt-12 space-y-0" stagger={0.08}>
            <span aria-hidden className="absolute top-3 bottom-3 left-[1.375rem] w-px bg-ink/10" />
            {entries.map((e, i) => {
              const Icon = e.icon;
              const showGroup = i === 0 || entries[i - 1].group !== e.group;
              return (
                <StaggerItem as="li" key={e.title} className="relative flex gap-6 pb-9 last:pb-0">
                  <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-ink/10 bg-paper text-pine shadow-soft">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="pt-1">
                    {showGroup && (
                      <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">
                        {e.group}
                      </p>
                    )}
                    <h3 className="font-display text-[1.35rem] leading-snug tracking-[-0.01em] text-ink">
                      {e.title}
                    </h3>
                    <p className="mt-1 text-[0.97rem] text-muted">{e.org}</p>
                    {e.meta && <div className="mt-2.5 text-sm text-muted">{e.meta}</div>}
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center gap-3 rounded-2xl border border-ink/10 bg-paper p-5">
              <Award className="size-5 text-brass" aria-hidden />
              <span className="text-sm font-semibold text-ink">WBMC Registration No.</span>
              {site.wbmcRegistration ? (
                <span className="text-sm text-muted">{site.wbmcRegistration}</span>
              ) : (
                <Pending>To be updated</Pending>
              )}
            </div>
          </Reveal>

          {achievements.length > 0 && (
            <Reveal delay={0.1}>
              <div className="mt-10">
                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">
                  Certifications &amp; achievements
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {achievements.map((a) => (
                    <li key={a.title} className="rounded-2xl border border-ink/10 bg-paper p-5">
                      <p className="font-semibold text-ink">{a.title}</p>
                      {(a.detail || a.year) && (
                        <p className="mt-1 text-sm text-muted">{[a.detail, a.year].filter(Boolean).join(" · ")}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>

        {/* Theatre imagery */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-28">
            <Reveal className="col-span-2">
              <figure className="relative aspect-[5/4] overflow-hidden rounded-[26px] bg-sand">
                <Image
                  src="/images/dr-asif-iqbal-surgery.jpg"
                  alt="Dr. Asif Iqbal performing orthopaedic surgery in the operating theatre"
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover object-[30%_40%]"
                />
              </figure>
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-sand">
                <Image
                  src="/images/dr-asif-iqbal-surgeon-scrubs.jpg"
                  alt="Dr. Asif Iqbal, orthopaedic surgeon, in surgical scrubs in the operating theatre"
                  fill
                  sizes="(min-width: 1024px) 17vw, 50vw"
                  className="object-cover object-[50%_25%]"
                />
              </figure>
            </Reveal>
            <Reveal delay={0.18}>
              <div
                className={cn(
                  "flex aspect-[3/4] flex-col justify-between rounded-[22px] bg-pine p-5 text-bone",
                )}
              >
                <span className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-bone/60">
                  In theatre
                </span>
                <p className="font-display text-[1.35rem] leading-snug tracking-[-0.01em] sm:text-2xl">
                  Surgical care, from planning to recovery.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
