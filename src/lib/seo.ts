import type { Metadata } from "next";
import { site, type FAQ } from "@/content/site";

/** Per-page metadata: unique title + description, canonical URL, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: site.name,
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export function faqLd(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function medicalPageLd({
  name,
  description,
  path,
  about,
}: {
  name: string;
  description: string;
  path: string;
  about?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name,
    description,
    url: `${site.url}${path}`,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    reviewedBy: { "@id": `${site.url}/#doctor` },
    ...(about ? { about: { "@type": "MedicalSpecialty", name: about } } : {}),
    lastReviewed: "2026-11-30",
  };
}
