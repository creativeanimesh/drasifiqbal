import { JsonLd } from "@/components/seo/JsonLd";
import { Specializations } from "@/components/sections/Specializations";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { specialties } from "@/content/site";
import { breadcrumbLd, medicalPageLd, pageMetadata } from "@/lib/seo";

const path = "/treatments";
const description =
  "Orthopaedic treatments by Dr. Asif Iqbal in Malda: fracture & trauma care, arthroscopy for ACL / PCL and meniscus tears, knee, hip and shoulder joint replacement, and spine care for disc prolapse.";

export const metadata = pageMetadata({
  title: "Orthopaedic Treatments in Malda — Fractures, Arthroscopy, Joint Replacement & Spine",
  description,
  path,
});

export default function TreatmentsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Treatments", path }]),
          medicalPageLd({ name: "Orthopaedic treatments", description, path, about: "Orthopedic" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: specialties.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: `https://drasifiqbal.in/treatments/${s.slug}`,
            })),
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Treatments", path }]}
        eyebrow="Specialisations & treatments"
        title={
          <>
            Orthopaedic care for <span className="italic text-pine">bones, joints &amp; spine.</span>
          </>
        }
        intro="Four areas of orthopaedic practice, each approached with careful diagnosis, a clear explanation of your options, and treatment planned around your recovery. Choose a treatment to learn more."
      />
      <Specializations />
      <div className="pt-24">
        <CtaBand title="Not sure which treatment you need?" text="Book a consultation. Dr. Iqbal will examine you, review your reports and explain your options." />
      </div>
    </>
  );
}
