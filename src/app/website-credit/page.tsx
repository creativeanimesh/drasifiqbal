import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About This Website",
  description: `Who made the website of ${site.name}, what is on it and who to contact about it.`,
  path: "/website-credit",
});

const contents = [
  "Treatment pages on joint replacement, arthroscopy and other orthopaedic care",
  "Consultation places and timings, town by town",
  "Answers to questions patients often ask before a visit",
  "A Bengali version of the main page",
];

const link = "font-semibold text-pine underline underline-offset-4 hover:text-ink";
const heading = "mt-11 font-display text-[1.6rem] leading-tight tracking-[-0.02em]";

export default function WebsiteCreditPage() {
  return (
    <article className="container-page pt-32 pb-24 text-[1.05rem] leading-relaxed lg:pt-40">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-[2.4rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">About this website</h1>
        <p className="mt-5 text-[1.18rem]">
          This is the official website of {site.fullName}, orthopaedic surgeon. The website, logo artwork and videos were made by G Way
          Agency, which also maintains the site.
        </p>

        <h2 className={heading}>What you will find here</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          {contents.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h2 className={heading}>Questions about the content</h2>
        <p className="mt-4">
          Medical information and consultation timings come from the doctor&rsquo;s team. For advice about your own condition, please call{" "}
          <a href={`tel:${site.phone.tel}`} className={`${link} whitespace-nowrap`}>
            {site.phone.display}
          </a>
          .
        </p>

        <h2 className={heading}>Who made the website</h2>
        <p className="mt-4">
          <a href="https://www.gwayagency.com" target="_blank" rel="noopener" className={link}>
            G Way Agency
          </a>{" "}
          is a digital marketing and web agency in Malda, West Bengal. You can read about{" "}
          <a href="https://www.gwayagency.com/work/dr-asif-iqbal-brand-website-reels" target="_blank" rel="noopener" className={link}>
            how this brand and website were made
          </a>
          .
        </p>
        <p className="mt-4">
          If a page does not open or something looks wrong, write to{" "}
          <a href="mailto:info@gwayagency.com" className={link}>
            info@gwayagency.com
          </a>
          .
        </p>
      </div>
    </article>
  );
}
