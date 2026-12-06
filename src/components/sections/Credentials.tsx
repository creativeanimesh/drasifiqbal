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
        className="container-page grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-ink/10"
      >
        {items.map((i, idx) => (
          <StaggerItem
            as="li"
            key={i.k}
            className={`py-6 sm:py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${idx < 2 ? "border-b border-ink/10 lg:border-b-0" : ""} ${idx % 2 === 0 ? "pr-4 sm:pr-6" : "border-l border-ink/10 pl-4 sm:pl-6 lg:border-l-0 lg:pl-8"}`}
          >
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brass sm:text-[0.68rem] sm:tracking-[0.22em]">{i.k}</p>
            <p className="mt-2 font-display text-[1.12rem] leading-snug tracking-[-0.01em] text-ink sm:mt-2.5 sm:text-[1.3rem]">{i.v}</p>
            <p className="mt-1 text-[0.8rem] leading-snug text-muted sm:text-sm">{i.s}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
