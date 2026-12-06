import { ArrowUpRight, MapPin, Phone, Stethoscope } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { site, whatsappLink } from "@/content/site";

type Key = "call" | "locations" | "treatments" | "whatsapp";
type Item = { key: Key; label: string; hint: string };

const ICONS: Record<Key, React.ElementType> = {
  call: Phone,
  locations: MapPin,
  treatments: Stethoscope,
  whatsapp: WhatsAppIcon,
};

const EN: Item[] = [
  { key: "call", label: "Book an appointment", hint: `Call ${site.phone.display}` },
  { key: "locations", label: "Chambers & timings", hint: "Where & when Dr. Iqbal consults" },
  { key: "treatments", label: "Treatments & surgery", hint: "Knee, hip, sports injuries, spine" },
  { key: "whatsapp", label: "WhatsApp us", hint: "Message to book or ask" },
];

/**
 * "What do you need?" shortcut tiles shown right under the hero, so patients
 * reach booking, timings or treatments in one tap.
 */
export function QuickActions({
  items = EN,
  hrefs = { locations: "/locations", treatments: "/treatments" },
  whatsappText = "Hello Dr. Asif Iqbal, I would like to book an appointment.",
  label = "Quick links",
}: {
  items?: Item[];
  hrefs?: { locations: string; treatments: string };
  whatsappText?: string;
  label?: string;
}) {
  const hrefFor = (k: Key) =>
    k === "call" ? `tel:${site.phone.tel}` : k === "whatsapp" ? whatsappLink(whatsappText) : hrefs[k];

  return (
    <nav aria-label={label} className="container-page relative z-10 -mt-6 pb-4 sm:-mt-10">
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = ICONS[item.key];
          const href = hrefFor(item.key);
          const external = href.startsWith("http");
          const cls =
            "group flex h-full items-center gap-3 rounded-2xl border border-ink/10 bg-paper/95 p-3.5 shadow-soft backdrop-blur transition-[box-shadow,border-color] hover:border-ink/25 hover:shadow-lift sm:gap-4 sm:p-5";
          const inner = (
            <>
              <span
                className={
                  item.key === "whatsapp"
                    ? "grid size-10 shrink-0 place-items-center rounded-xl bg-[#1f8f5f] text-white sm:size-12"
                    : item.key === "call"
                      ? "grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-bone sm:size-12"
                      : "grid size-10 shrink-0 place-items-center rounded-xl bg-pine-soft text-pine sm:size-12"
                }
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.92rem] leading-snug font-semibold text-ink sm:text-[1rem]">
                  {item.label}
                </span>
                <span className="mt-0.5 hidden text-[0.8rem] text-muted sm:block">{item.hint}</span>
              </span>
              <ArrowUpRight
                className="hidden size-4 shrink-0 text-ink/40 transition-transform group-hover:rotate-45 group-hover:text-ink sm:block"
                aria-hidden
              />
            </>
          );
          return (
            <li key={item.key}>
              {href.startsWith("/") ? (
                <Link href={href} className={cls}>
                  {inner}
                </Link>
              ) : (
                <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
