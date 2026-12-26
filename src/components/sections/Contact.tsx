"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hospital, locations, site, specialties, whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

const inputCls =
  "peer w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] outline-none focus:border-pine focus:ring-4 focus:ring-pine/10 aria-[invalid=true]:border-red-700/60";
const labelCls = "mb-2 block text-[0.8rem] font-semibold text-ink/80";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").replace(/[^\d+]/g, "");
    const chamber = String(fd.get("chamber") ?? "");
    const concern = String(fd.get("concern") ?? "");
    const message = String(fd.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) next.phone = "Please enter a valid 10-digit mobile number.";
    if (message.length < 5) next.message = "Please briefly describe your concern.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const lines = [
      "Hello Dr. Asif Iqbal, I would like to request an appointment.",
      "",
      `Name: ${name}`,
      `Mobile: ${phone}`,
    ];
    if (chamber) lines.push(`Preferred location: ${chamber}`);
    if (concern) lines.push(`Area of concern: ${concern}`);
    lines.push(`Details: ${message}`);
    const text = lines.join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative bg-paper py-24 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: details */}
          <div className="lg:col-span-5">
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact & appointments"
              title={
                <>
                  Book your <span className="italic text-pine">consultation.</span>
                </>
              }
              intro="Send an enquiry on WhatsApp, or call the helpline. Our team will help you choose a suitable location and time."
            />

            <Reveal delay={0.1}>
              <ul className="mt-10 space-y-3">
                <li>
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-shadow hover:shadow-soft"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-ink text-bone">
                      <Phone className="size-5" aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                        Appointment helpline
                      </span>
                      <span className="mt-0.5 block text-lg font-semibold text-ink">{site.phone.display}</span>
                    </span>
                    <ArrowRight className="size-5 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-pine" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink("Hello Dr. Asif Iqbal, I would like to book an appointment.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-shadow hover:shadow-soft"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-[#1f8f5f] text-white">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-lg font-semibold text-ink">Message to enquire</span>
                    </span>
                    <ArrowRight className="size-5 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-pine" aria-hidden />
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-shadow hover:shadow-soft"
                    >
                      <span className="grid size-12 place-items-center rounded-xl bg-pine text-bone">
                        <Mail className="size-5" aria-hidden />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">Email</span>
                        <span className="mt-0.5 block text-lg font-semibold text-ink">{site.email}</span>
                      </span>
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={hospital.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-shadow hover:shadow-soft"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brass-soft text-brass">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                        Hospital &amp; surgery
                      </span>
                      <span className="mt-0.5 block font-semibold text-ink">
                        {hospital.name}, {hospital.town}
                      </span>
                      <span className="block text-sm text-muted">{hospital.role}</span>
                    </span>
                    <ArrowRight className="size-5 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-pine" aria-hidden />
                  </a>
                </li>
              </ul>
              <ProfileLinks className="mt-5" />
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-bone p-6 shadow-soft sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="size-14 text-pine" aria-hidden />
                    <h3 className="mt-6 font-display text-3xl tracking-[-0.02em] text-ink">Almost done</h3>
                    <p className="mt-3 max-w-sm text-muted">
                      WhatsApp has opened with your enquiry. Press <strong>send</strong> there and the team will get
                      back to you to confirm your appointment.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <a
                        href={`tel:${site.phone.tel}`}
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-bone hover:bg-pine"
                      >
                        <Phone className="size-4" aria-hidden /> Call instead
                      </a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="inline-flex h-12 items-center rounded-full border border-ink/15 px-6 font-semibold text-ink hover:border-ink/40"
                      >
                        New enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate
                    onSubmit={onSubmit}
                    aria-labelledby="form-title"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 id="form-title" className="font-display text-[1.7rem] tracking-[-0.02em] text-ink">
                        Appointment enquiry
                      </h3>
                      <span className="hidden items-center gap-1.5 rounded-full bg-pine-soft px-3 py-1 text-xs font-semibold text-pine sm:inline-flex">
                        <MessageCircle className="size-3.5" aria-hidden /> Sent via WhatsApp
                      </span>
                    </div>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelCls}>
                          Full name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          className={inputCls}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-err" : undefined}
                        />
                        <FieldError id="name-err" msg={errors.name} />
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelCls}>
                          Mobile number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="10-digit mobile"
                          className={inputCls}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "phone-err" : undefined}
                        />
                        <FieldError id="phone-err" msg={errors.phone} />
                      </div>
                      <div>
                        <label htmlFor="chamber" className={labelCls}>
                          Preferred location
                        </label>
                        <select id="chamber" name="chamber" className={cn(inputCls, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230e1b2b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] pr-10")} defaultValue="">
                          <option value="">No preference</option>
                          {locations.map((l) => (
                            <option key={l.town} value={l.town}>
                              {l.town}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="concern" className={labelCls}>
                          Area of concern
                        </label>
                        <select id="concern" name="concern" className={cn(inputCls, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230e1b2b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] pr-10")} defaultValue="">
                          <option value="">Not sure / general</option>
                          {specialties.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="message" className={labelCls}>
                          Briefly describe your problem *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="e.g. Knee pain for 3 months, worse on climbing stairs"
                          className={cn(inputCls, "resize-none")}
                          aria-invalid={!!errors.message}
                          aria-describedby={errors.message ? "message-err" : undefined}
                        />
                        <FieldError id="message-err" msg={errors.message} />
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
                      <p className="max-w-xs text-xs leading-relaxed text-muted">
                        Your details are sent only to the doctor&rsquo;s WhatsApp — nothing is stored on this website.
                      </p>
                      <button
                        type="submit"
                        className="group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 font-semibold text-bone shadow-[0_10px_30px_-12px_rgb(14_27_43/0.55)] transition-colors duration-300 hover:bg-pine active:scale-[0.98] sm:w-auto"
                      >
                        <WhatsAppIcon className="size-5" />
                        Send enquiry
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 text-[0.8rem] font-medium text-red-800"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
