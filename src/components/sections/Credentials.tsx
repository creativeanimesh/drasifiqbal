import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { hospital, membership, site } from "@/content/site";

const items = [
  { k: "Post-graduation", v: "MS Orthopaedics", s: "Delhi" },
  { k: "Graduation", v: "MBBS", s: "WBUHS, West Bengal" },
  { k: "Hospital", v: hospital.name, s: `${hospital.role}, ${hospital.town}` },
  { k: "WBMC Reg. No.", v: site.wbmcRegistration ?? "—", s: `Member, ${membership.short}` },
];

export function Credentials() {
  return (
    <section aria-label="Credentials" className="border-y border-ink/10 bg-paper">
      <Stagger
        as="ul"
        className="container-page grid grid-cols-1 divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        {items.map((i, idx) => (
          <StaggerItem
            as="li"
            key={i.k}
            className={`py-7 sm:py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${idx < 2 ? "sm:border-b sm:border-ink/10 lg:border-b-0" : ""} ${idx % 2 === 0 ? "sm:pr-6" : "sm:pl-6 lg:pl-8"}`}
          >
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brass">{i.k}</p>
            <p className="mt-2.5 font-display text-[1.3rem] leading-snug tracking-[-0.01em] text-ink">{i.v}</p>
            <p className="mt-1 text-sm text-muted">{i.s}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
