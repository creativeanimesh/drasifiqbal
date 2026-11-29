import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { generalFaqs } from "@/content/site";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

const path = "/faq";

export const metadata = pageMetadata({
  title: "Patient FAQs — Appointments, Timings & Treatment",
  description:
    "Answers to common questions about booking an appointment with Dr. Asif Iqbal, consultation timings in Malda, Samsi and Chanchal, what to bring, and orthopaedic treatment.",
  path,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "FAQ", path }]), faqLd(generalFaqs)]} />
      <PageHero
        crumbs={[{ name: "FAQ", path }]}
        eyebrow="Patient questions"
        title={
          <>
            Frequently asked <span className="italic text-pine">questions.</span>
          </>
        }
        intro="Everything you need to know before your visit. If your question isn't here, call or WhatsApp the appointment helpline."
      />
      <section className="container-page pb-24">
        <Reveal className="mx-auto max-w-3xl">
          <FaqList faqs={generalFaqs} />
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
