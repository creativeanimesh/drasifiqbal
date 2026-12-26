import type { MetadataRoute } from "next";
import { locations, site, specialties } from "@/content/site";

const LAST_MODIFIED = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, images?: string[]) => ({
    url: `${site.url}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority,
    ...(images ? { images: images.map((i) => `${site.url}${i}`) } : {}),
  });
  const langs = { languages: { "en-IN": `${site.url}/`, "bn-IN": `${site.url}/bn`, "x-default": `${site.url}/` } };
  return [
    { ...page("/", 1, ["/images/dr-asif-iqbal-knee-consultation.jpg", "/images/dr-asif-iqbal-white-coat.jpg"]), alternates: langs },
    { ...page("/bn", 0.9), alternates: langs },
    page("/about", 0.9, ["/images/dr-asif-iqbal-studio-portrait.jpg", "/images/dr-asif-iqbal-hospital.jpg"]),
    page("/treatments", 0.9),
    ...specialties.map((s) => page(`/treatments/${s.slug}`, 0.8, [s.image])),
    page("/locations", 0.9),
    ...locations.map((l) => page(`/locations/${l.slug}`, 0.8)),
    page("/faq", 0.6),
    page("/contact", 0.8),
    page("/website-credit", 0.2),
  ];
}
