import { ArrowUpRight, Globe, Phone } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { FacebookIcon, GoogleIcon, InstagramIcon } from "@/components/brand/WhatsAppIcon";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Google Review, Instagram & Facebook",
    description: `Review ${site.name} on Google, or follow on Instagram and Facebook.`,
    path: "/links",
  }),
  robots: { index: false, follow: true },
};

/** Opened by the QR on the printed A6 card (which encodes /links): keep this path working. */
export default function LinksPage() {
  const links = [
    { href: site.google.review, label: "Review on Google", bn: "গুগলে রিভিউ দিন", icon: <GoogleIcon className="size-6" />, tile: "bg-white ring-1 ring-ink/10" },
    { href: site.social.instagram, label: "Instagram", bn: "ইনস্টাগ্রামে ফলো করুন", icon: <InstagramIcon className="size-6" />, tile: "bg-[#c13584] text-white" },
    { href: site.social.facebook, label: "Facebook", bn: "ফেসবুক পেজ দেখুন", icon: <FacebookIcon className="size-6" />, tile: "bg-[#1877f2] text-white" },
  ].filter((l) => l.href);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-ink px-5 py-10 text-bone">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <LogoMark className="mx-auto size-24" title="" onDark priority />
          <h1 className="mt-4 font-display text-[1.9rem] leading-tight tracking-[-0.02em]">{site.fullName}</h1>
          <p className="mt-1.5 text-[0.92rem] text-brass-soft">{site.title}</p>
        </div>

        <ul className="mt-8 space-y-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href as string}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl bg-bone p-3.5 text-ink transition-colors hover:bg-white"
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${l.tile}`}>{l.icon}</span>
                <span className="flex-1">
                  <span className="block text-[1.08rem] font-semibold">{l.label}</span>
                  <span lang="bn" className="block text-[0.9rem] text-muted">{l.bn}</span>
                </span>
                <ArrowUpRight className="size-5 text-ink/40 transition-transform group-hover:rotate-45" aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center gap-7 text-[0.92rem] font-semibold">
          <a href={`tel:${site.phone.tel}`} className="inline-flex h-11 items-center gap-2 text-bone/85 hover:text-white">
            <Phone className="size-4" aria-hidden /> Call
          </a>
          <Link href="/" className="inline-flex h-11 items-center gap-2 text-bone/85 hover:text-white">
            <Globe className="size-4" aria-hidden /> Website
          </Link>
        </div>
      </div>
    </div>
  );
}
