import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, GoogleIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/brand/WhatsAppIcon";
import { Reveal } from "@/components/ui/Reveal";
import { hospital, locations, navLinks, site, specialties, whatsappLink } from "@/content/site";
import { Year } from "./Year";

export function Footer() {
  const socials = [
    { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
    site.social.facebook && { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    site.social.instagram && { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    site.social.youtube && { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof WhatsAppIcon }[];

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      {/* Closing CTA */}
      <div className="container-page border-b border-white/10 py-20 sm:py-24">
        <Reveal className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl font-display text-[2.4rem] leading-[1.05] font-light tracking-[-0.03em] text-balance sm:text-[3.4rem] lg:text-[4rem]">
            Pain shouldn&rsquo;t decide how you move. <span className="italic text-brass-soft">Let&rsquo;s talk.</span>
          </h2>
          <div className="flex w-full shrink-0 flex-col gap-3 whitespace-nowrap sm:w-auto sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-bone px-7 font-semibold text-ink transition-colors hover:bg-white"
            >
              Book Appointment
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden />
            </Link>
            <a
              href={`tel:${site.phone.tel}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-bone transition-colors hover:border-white/50"
            >
              <Phone className="size-4" aria-hidden /> {site.phone.display}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-bone/60">
            {site.fullName} — {site.degrees}. {site.title} specialising in{" "}
            {site.specialties.join(", ").replace(/, ([^,]*)$/, " & $1")}.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Social and messaging">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-bone/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Icon className="size-4.5" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.google.review}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4.5 text-[0.9rem] font-semibold text-bone/90 transition-colors hover:border-white/40 hover:text-white"
          >
            <GoogleIcon className="size-4.5" /> Review on Google
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">Explore</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {[{ href: "/", label: "Home" }, ...navLinks].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-bone/70 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">Treatments</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {specialties.map((s) => (
              <li key={s.id}>
                <Link href={`/treatments/${s.slug}`} className="text-bone/70 transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">Contact</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-bone/70">
            <li>
              <a href={`tel:${site.phone.tel}`} className="transition-colors hover:text-white">
                Helpline: {site.phone.display}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
            )}
            <li>
              Locations:{" "}
              {locations.map((l, i) => (
                <span key={l.slug}>
                  {i > 0 && " · "}
                  <Link href={`/locations/${l.slug}`} className="transition-colors hover:text-white">
                    {l.town}
                  </Link>
                </span>
              ))}
            </li>
            <li>
              Hospital:{" "}
              <a href={hospital.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                {hospital.name}, {hospital.town}
              </a>
            </li>
            <li>{site.region}</li>
            <li>
              <Link href="/bn" hrefLang="bn" lang="bn" className="font-semibold text-brass-soft transition-colors hover:text-white">
                বাংলায় পড়ুন →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-3 border-t border-white/10 py-7 pb-24 text-[0.8rem] text-bone/45 sm:flex-row sm:items-center sm:justify-between md:pb-7">
        <p>
          © <Year /> {site.fullName}. All rights reserved.
        </p>
        <p>Website content is for general information and is not a substitute for medical advice.</p>
        <p>
          Developed &amp; Maintained by{" "}
          <a
            href="https://gwayagency.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-bone/70 transition-colors hover:text-white"
          >
            G Way Agency
          </a>{" "}
          ·{" "}
          <Link href="/website-credit" className="underline underline-offset-2 transition-colors hover:text-white">
            About this website
          </Link>
        </p>
      </div>
    </footer>
  );
}
