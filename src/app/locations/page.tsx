import { JsonLd } from "@/components/seo/JsonLd";
import { PatientInfo } from "@/components/sections/PatientInfo";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const path = "/locations";

export const metadata = pageMetadata({
  title: "Hospital, Chambers & OPD Timings — Malda, Samsi & Chanchal",
  description:
    "Dr. Asif Iqbal's hospital (DMR Mercy Hospital, Malda) and OPD chambers in Malda Town, Samsi and Chanchal — chamber names, days and timings. Call +91 76999 68449 to book.",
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
