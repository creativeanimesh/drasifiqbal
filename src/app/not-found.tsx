import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center pt-32 pb-24">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-pine">Error 404</p>
      <h1 className="mt-5 font-display text-[3rem] leading-[1.05] font-light tracking-[-0.03em] text-ink sm:text-[4rem]">
        This page <span className="italic text-pine">doesn&rsquo;t exist.</span>
      </h1>
      <p className="mt-5 max-w-lg text-[1.05rem] text-muted">
        The link may be old or mistyped. You can go back home, or call {site.phone.display} to book an appointment.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/">
          <ArrowLeft className="size-4" aria-hidden /> Back to home
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Book appointment
        </ButtonLink>
      </div>
    </section>
  );
}
