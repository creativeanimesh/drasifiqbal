import { HeartHandshake, Languages, MapPinned, Microscope } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Patient-centred",
    body: "Time to listen, examine and explain — so you understand your condition and every option before deciding.",
  },
  {
    icon: Microscope,
    title: "Specialist expertise",
    body: "MS in Orthopaedics with focused practice in trauma, arthroscopy, joint replacement and spine care.",
  },
  {
    icon: MapPinned,
    title: "Care close to home",
    body: "Weekly consultations in Malda, Samsi and Chanchal, so specialist advice is never too far away.",
  },
  {
    icon: Languages,
    title: "Clear communication",
    body: "Consultations in English, Bengali and Hindi, with bilingual guidance available on the appointment helpline.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-paper py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHeading
          id="why-heading"
          align="center"
          eyebrow="Why patients choose Dr. Iqbal"
          title={
            <>
              Personal attention, <span className="italic text-pine">specialist standards.</span>
            </>
          }
        />
        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <StaggerItem key={r.title} className="group bg-paper p-7 transition-colors duration-500 hover:bg-white sm:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-pine-soft text-pine transition-[background-color,color,transform] duration-500 group-hover:-rotate-6 group-hover:bg-pine group-hover:text-bone">
                  <Icon className="size-[1.35rem]" aria-hidden />
                </span>
                <h3 className="mt-7 font-display text-[1.4rem] tracking-[-0.01em] text-ink">{r.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted text-pretty">{r.body}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
