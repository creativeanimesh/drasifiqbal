import { JsonLd } from "@/components/seo/JsonLd";
import { PatientInfo } from "@/components/sections/PatientInfo";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const path = "/locations";

export const metadata = pageMetadata({
  title: "Locations & OPD Timings — Malda, Samsi & Chanchal",
  description:
    "Dr. Asif Iqbal's orthopaedic consultation days and timings in Malda (Sun, Tue, Thu 5–8 PM), Samsi and Chanchal. Call +91 76999 68449 to book.",
  path,
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Locations", path }])} />
      <PageHero
        crumbs={[{ name: "Locations", path }]}
        eyebrow="Consultation locations"
        title={
          <>
            Malda, Samsi <span className="italic text-pine">&amp; Chanchal.</span>
          </>
        }
        intro="Specialist orthopaedic consultations every week, close to home. Check the days and timings below, then call or WhatsApp to book."
      />
      <div className="-mt-16">
        <PatientInfo />
      </div>
      <CtaBand />
    </>
  );
}
