import { Plus } from "lucide-react";
import type { FAQ } from "@/content/site";

/** Accessible accordion built on <details>, so it works without JavaScript and is fully crawlable. */
export function FaqList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="divide-y divide-ink/10 overflow-hidden rounded-[24px] border border-ink/10 bg-paper">
      {faqs.map((f, i) => (
        <details key={f.q} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-5 text-left sm:p-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[1.15rem] leading-snug tracking-[-0.01em] text-ink sm:text-[1.25rem]">{f.q}</h3>
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="-mt-1 px-5 pb-6 text-[0.98rem] leading-relaxed text-muted text-pretty sm:px-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
