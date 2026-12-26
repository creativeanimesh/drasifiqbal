import { FacebookIcon, GoogleIcon, InstagramIcon } from "@/components/brand/WhatsAppIcon";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

const LABELS = {
  en: { review: "Review on Google", instagram: "Instagram", facebook: "Facebook", group: "Google review and social pages" },
  bn: { review: "গুগলে রিভিউ দিন", instagram: "ইনস্টাগ্রাম", facebook: "ফেসবুক", group: "গুগল রিভিউ ও সোশ্যাল পেজ" },
};

/** Labelled buttons: write a Google review, Instagram page, Facebook page. */
export function ProfileLinks({ lang = "en", tone = "light", className }: { lang?: "en" | "bn"; tone?: "light" | "dark"; className?: string }) {
  const t = LABELS[lang];
  const links = [
    { href: site.google.review, label: t.review, icon: <GoogleIcon className="size-4.5" /> },
    { href: site.social.instagram, label: t.instagram, icon: <InstagramIcon className="size-4.5" /> },
    { href: site.social.facebook, label: t.facebook, icon: <FacebookIcon className="size-4.5" /> },
  ].filter((l) => l.href);

  return (
    <ul aria-label={t.group} className={cn("flex flex-wrap gap-2.5", className)}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href as string}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-full border px-4.5 text-[0.9rem] font-semibold transition-colors",
              tone === "dark"
                ? "border-white/20 text-bone hover:border-white/50"
                : "border-ink/12 bg-white text-ink hover:border-ink/35",
            )}
          >
            {l.icon} {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
