"use client";

import { ArrowUpRight, Building2, CalendarCheck, Check, ClipboardList, Clock, FileText, MapPin, Phone, PhoneCall, Pill, Stethoscope, Store, Timer } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hospital, locations, site } from "@/content/site";
import { cn } from "@/lib/cn";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const noopSubscribe = () => () => {};

const steps = [
  {
    icon: PhoneCall,
    title: "Call or WhatsApp",
    body: `Reach the central helpline on ${site.phone.display}, on call or WhatsApp.`,
  },
  {
    icon: CalendarCheck,
    title: "Choose a location & day",
    body: "Pick Malda, Samsi or Chanchal and a consultation day that suits you. Bilingual guidance is available in English and Bengali.",
  },
  {
    icon: Stethoscope,
    title: "Visit for consultation",
    body: "Arrive a little early with your reports. Dr. Iqbal will examine you and explain your treatment options.",
  },
];

const guidelines = [
  { icon: FileText, text: "Bring previous X-rays, MRI / CT scans and medical reports, including any discharge summaries." },
  { icon: Pill, text: "Carry a list of the medicines you take, and mention any allergies or long-term conditions." },
  { icon: Timer, text: "Please arrive 10–15 minutes before your slot. Confirm timings by phone before travelling, especially on holidays." },
  { icon: ClipboardList, text: "Wear loose clothing that allows the affected joint or limb to be examined comfortably." },
];

export function PatientInfo() {
  // Client-only "today" (null during SSR so markup stays deterministic).
  const today = useSyncExternalStore(
    noopSubscribe,
    () => DAYS[new Date().getDay()],
    () => null,
  );

  return (
    <section id="patients" aria-labelledby="patients-heading" className="py-24 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            id="patients-heading"
            eyebrow="Patient information"
            title={
              <>
                Locations &amp; <span className="italic text-pine">consultation timings.</span>
              </>
            }
            intro="Surgery and full-time OPD at DMR Mercy Hospital, Malda, plus weekly OPD chambers in Malda Town, Samsi and Chanchal. Check the days below, then call or WhatsApp to book."
          />
          <Reveal delay={0.1} className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-2xl border border-ink/10 bg-paper p-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">
                Appointment helpline
              </p>
              <a
                href={`tel:${site.phone.tel}`}
                className="mt-2 flex items-center gap-2 font-display text-2xl text-ink transition-colors hover:text-pine"
              >
                <Phone className="size-5" aria-hidden /> {site.phone.display}
              </a>
              <p className="mt-1 text-sm text-muted">Bilingual guidance in English &amp; Bengali</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div className="grid gap-6 rounded-[28px] bg-ink p-7 text-bone sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brass-soft">
                <Building2 className="size-4" aria-hidden /> Hospital · OPD &amp; operation theatre
              </p>
              <h3 className="mt-3 font-display text-[1.9rem] leading-tight tracking-[-0.01em] sm:text-[2.3rem]">
                {hospital.name}, {hospital.town}
              </h3>
              <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-bone/70">
                {hospital.role}. {hospital.summary} Patients seen at any chamber can be admitted here for surgery,
                with follow-up back at their nearest chamber.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {hospital.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[0.82rem] text-bone/85">
                    <Check className="size-3.5 text-brass-soft" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-bone px-6 text-sm font-semibold text-ink transition-colors hover:bg-white lg:w-auto"
              >
                <Phone className="size-4" aria-hidden /> Book OPD / surgery
              </a>
              <a
                href={hospital.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-bone transition-colors hover:border-white/50 lg:w-auto"
              >
                Visit dmrmercy.com <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>

        <Stagger as="ul" className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4" stagger={0.1}>
          {locations.map((loc) => {
            const openToday = !!(today && loc.sessions.some((s) => s.days.includes(today)));
            return (
              <StaggerItem
                as="li"
                key={loc.town}
                className="flex flex-col rounded-[24px] border border-ink/10 bg-paper p-6 transition-shadow duration-500 hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="flex items-center gap-2 font-display text-[1.7rem] leading-none tracking-[-0.01em] text-ink">
                    <MapPin className="size-5 text-brass" aria-hidden />
                    <Link href={`/locations/${loc.slug}`} className="hover:text-pine">
                      {loc.town}
                    </Link>
                  </h3>
                  {openToday && (
                    <span className="shrink-0 rounded-full bg-pine-soft px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-pine">
                      Open today
                    </span>
                  )}
                </div>

                {loc.byCall && (
                  <p className="mt-6 flex items-start gap-2 rounded-xl bg-bone p-3.5 text-[0.95rem] text-ink">
                    <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden />
                    <span>
                      <span className="block font-semibold">Timings vary</span>
                      <span className="text-muted">Call to confirm before visiting.</span>
                    </span>
                  </p>
                )}
                <ul className="mt-6 space-y-5">
                  {loc.sessions.map((s) => (
                    <li key={s.days.join() + s.time}>
                      <div className="flex gap-1" aria-hidden>
                        {DAYS.map((d) => (
                          <span
                            key={d}
                            className={cn(
                              "grid h-8 flex-1 place-items-center rounded-lg text-[0.7rem] font-semibold",
                              s.days.includes(d) ? "bg-ink text-bone" : "bg-ink/[0.04] text-ink/30",
                            )}
                          >
                            {d.slice(0, 2)}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2.5 flex flex-wrap items-center gap-x-2 text-[0.95rem] text-ink">
                        <Clock className="size-4 text-brass" aria-hidden />
                        <span className="font-semibold">{s.days.join(", ")}</span>
                        <span className="text-muted">· {s.time}</span>
                      </p>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5">
                  {loc.chambers.map((c) => (
                    <li key={c.name} className="flex gap-2.5">
                      <Store className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
                      <span>
                        <span className="block text-[0.93rem] font-semibold text-ink">{c.name}</span>
                        <span className="block text-[0.85rem] text-muted">{c.address}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`tel:${site.phone.tel}`}
                  className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-bone transition-colors hover:bg-pine"
                  style={{ marginTop: "1.75rem" }}
                >
                  <Phone className="size-4" aria-hidden /> Book in {loc.town}
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal>
          <p className="mt-4 text-sm text-muted">
            Timings may change on holidays. Please call {site.phone.display} to confirm before travelling.
          </p>
        </Reveal>

        {/* Process + guidelines */}
        <div className="mt-24 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <h3 className="font-display text-[1.9rem] tracking-[-0.02em] text-ink">How to book an appointment</h3>
            </Reveal>
            <Stagger as="ol" className="mt-8 space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <StaggerItem as="li" key={s.title} className="flex gap-5 rounded-2xl border border-ink/10 bg-paper p-5">
                    <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-pine text-bone">
                      <Icon className="size-5" aria-hidden />
                      <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-brass text-[0.7rem] font-bold text-white">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <h3 className="font-display text-[1.9rem] tracking-[-0.02em] text-ink">Before your visit</h3>
            </Reveal>
            <Stagger as="ul" className="mt-8 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-paper">
              {guidelines.map((g) => {
                const Icon = g.icon;
                return (
                  <StaggerItem as="li" key={g.text} className="flex gap-4 p-5">
                    <Icon className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden />
                    <p className="text-[0.95rem] leading-relaxed text-ink/85">{g.text}</p>
                  </StaggerItem>
                );
              })}
            </Stagger>
            <Reveal delay={0.1}>
              <p className="mt-5 rounded-2xl bg-brass-soft/60 p-5 text-sm leading-relaxed text-ink/80">
                <strong className="font-semibold text-ink">In an emergency</strong> — such as a severe injury,
                suspected fracture with deformity, or loss of sensation — please go directly to the nearest
                hospital emergency department.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
