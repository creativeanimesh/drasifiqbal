"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, GraduationCap, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const item = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Background: soft wash + hairline grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_20%,#fff_0%,transparent_70%)]" />
        <div className="absolute inset-y-0 left-1/2 hidden w-px bg-ink/[0.05] lg:block" />
        <div className="absolute inset-x-0 top-[62%] hidden h-px bg-ink/[0.05] lg:block" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-7 lg:pr-6">
          <motion.p
            {...item(0.15)}
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/60 py-1.5 pr-4 pl-1.5 text-[0.8rem] font-medium text-ink/80 backdrop-blur"
          >
            <span className="relative size-7 overflow-hidden rounded-full bg-sand ring-2 ring-white">
              <Image
                src="/images/dr-asif-iqbal-white-coat.jpg"
                alt=""
                fill
                sizes="28px"
                className="object-cover object-[50%_18%] scale-[2.6] origin-[50%_18%]"
              />
            </span>
            {site.degreesShort}
            <span className="hidden sm:inline">· WBMC Reg. No. {site.wbmcRegistration}</span>
          </motion.p>

          <h1 id="hero-heading" className="mt-7">
            <motion.span
              {...item(0.25)}
              className="block text-[0.95rem] font-semibold tracking-[0.02em] text-pine"
            >
              Dr. Asif Iqbal <span className="text-pine/50">—</span> {site.title}
              <span className="hidden sm:inline"> in Malda</span>
            </motion.span>
            <motion.span
              {...item(0.35)}
              className="mt-4 block font-display text-[2.85rem] leading-[1.02] font-light tracking-[-0.035em] text-ink text-balance sm:text-[3.9rem] lg:text-[4.6rem] xl:text-[5.1rem]"
            >
              Restoring movement, with{" "}
              <em className="font-normal text-pine italic">precision</em> &amp; care.
            </motion.span>
          </h1>

          <motion.p
            {...item(0.5)}
            className="mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted text-pretty sm:text-lg"
          >
            Knee &amp; hip replacement, keyhole (arthroscopic) joint surgery, fracture and spine
            care — with surgery at DMR Mercy Hospital, Malda and weekly OPD chambers in Malda
            Town, Samsi and Chanchal.
          </motion.p>

          <motion.div {...item(0.62)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/contact" size="lg">
              Book an Appointment
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href="/treatments" variant="secondary" size="lg">
              Explore Treatments
            </ButtonLink>
          </motion.div>

          <motion.dl
            {...item(0.75)}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-7 sm:grid-cols-3"
          >
            <div>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Helpline
              </dt>
              <dd className="mt-1.5">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="text-[0.98rem] font-semibold text-ink transition-colors hover:text-pine"
                >
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Locations
              </dt>
              <dd className="mt-1.5 text-[0.98rem] font-semibold text-ink">
                {site.towns.join(" · ")}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Languages
              </dt>
              <dd className="mt-1.5 text-[0.98rem] font-semibold text-ink">
                {site.languages.join(", ")}
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[25rem] sm:max-w-[28rem] lg:col-span-5 lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, clipPath: "inset(18% 0% 0% 0% round 999px 999px 28px 28px)" }}
            animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)" }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[28px] bg-sand shadow-lift"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-4%_0_-4%_0]">
              <Image
                src="/images/dr-asif-iqbal-white-coat.jpg"
                alt="Dr. Asif Iqbal, Joint Replacement & Arthroscopic Surgeon in Malda, in his consultation room"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
                className="object-cover object-[50%_18%]"
              />
            </motion.div>
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/35 to-transparent"
            />
          </motion.div>

          {/* Decorative arch outline */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="absolute -inset-3 -z-10 rounded-t-full rounded-b-[36px] border border-brass/40 sm:-inset-4"
          />

          {/* Floating credential card */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
            className="absolute top-[18%] -left-10 hidden sm:block lg:-left-14"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/85 p-3 pr-5 shadow-soft backdrop-blur-md">
              <span className="grid size-10 place-items-center rounded-xl bg-pine-soft text-pine">
                <GraduationCap className="size-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Post-graduate
                </span>
                <span className="mt-0.5 block text-[0.92rem] font-semibold text-ink">
                  MS Orthopaedics, Delhi
                </span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
            className="absolute -right-2 bottom-8 sm:-right-8 lg:-right-6 xl:-right-10"
          >
            <div className="rounded-2xl bg-ink p-4 pr-5 text-bone shadow-lift">
              <span className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-bone/60">
                <MapPin className="size-3.5 text-brass" aria-hidden /> Consulting at
              </span>
              <span className="mt-1.5 block font-display text-lg leading-tight">
                Malda · Samsi
                <br />
                Chanchal
              </span>
              <a
                href={`tel:${site.phone.tel}`}
                className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-brass-soft hover:text-white"
              >
                <Phone className="size-3.5" aria-hidden /> Call to book
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
