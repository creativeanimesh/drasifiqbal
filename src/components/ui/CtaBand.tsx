import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/content/site";

/** Booking call-to-action used at the end of inner pages. */
export function CtaBand({
  title = "Book a consultation with Dr. Asif Iqbal",
  text = "Consultations every week in Malda, Samsi and Chanchal. Call or WhatsApp to choose a day that suits you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-page pb-24 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-pine px-6 py-12 text-bone sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(179_136_79/0.35),transparent_70%)]"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-[2rem] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2.6rem]">
                {title}
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-bone/75">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="light" size="lg">
                Book appointment <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 font-semibold whitespace-nowrap text-bone transition-colors hover:border-white/60"
              >
                <Phone className="size-4" aria-hidden /> {site.phone.display}
              </a>
              <a
                href={whatsappLink("Hello Dr. Asif Iqbal, I would like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book on WhatsApp"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1f8f5f] px-6 font-semibold text-white sm:w-14 sm:px-0"
              >
                <WhatsAppIcon className="size-5" />
                <span className="sm:sr-only">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
