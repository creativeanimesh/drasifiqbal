import { JsonLd } from "@/components/seo/JsonLd";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

const path = "/contact";

export const metadata = pageMetadata({
  title: "Book an Appointment — Contact Dr. Asif Iqbal",
  description: `Book an orthopaedic consultation with Dr. Asif Iqbal in Malda, Samsi or Chanchal. Call or WhatsApp ${site.phone.display}, or send an appointment enquiry online.`,
  path,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Contact", path }]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Dr. Asif Iqbal",
            url: `${site.url}${path}`,
            mainEntity: { "@id": `${site.url}/#practice` },
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Contact", path }]}
        eyebrow="Appointments"
        title={
          <>
            Book an <span className="italic text-pine">appointment.</span>
          </>
        }
        intro={`Call or WhatsApp ${site.phone.display}, or send your details below and the team will confirm a suitable day and location.`}
      />
      <div className="-mt-10">
        <Contact />
      </div>
    </>
  );
}
