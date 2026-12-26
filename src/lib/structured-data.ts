import { hospital, locations, education, membership, site, specialties } from "@/content/site";

const DAY_MAP: Record<string, string> = {
  Sun: "Sunday",
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
};

/** "5:00 PM – 8:00 PM" -> ["17:00", "20:00"] */
function parseRange(range: string): [string, string] | null {
  const m = range.match(/(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return null;
  const to24 = (h: string, min: string, ap: string) => {
    let hh = Number(h) % 12;
    if (ap.toUpperCase() === "PM") hh += 12;
    return `${String(hh).padStart(2, "0")}:${min}`;
  };
  return [to24(m[1], m[2], m[3]), to24(m[4], m[5], m[6])];
}

/** Schema.org JSON-LD — built only from verified information in content/site.ts. */
export function buildStructuredData() {
  const profiles = [site.social.facebook, site.social.instagram, site.social.youtube].filter(Boolean);
  const personId = `${site.url}/#doctor`;
  const practiceId = `${site.url}/#practice`;

  const clinics = locations.map((l, i) => ({
    "@type": "MedicalClinic",
    "@id": `${site.url}/#location-${i + 1}`,
    name: `${site.name} — Orthopaedic consultation, ${l.town}`,
    telephone: site.phone.tel,
    medicalSpecialty: "Orthopedic",
    ...(l.byCall ? { description: "No fixed weekly timings. Call before visiting." } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: l.chambers.map((c) => `${c.name}, ${c.address}`).join("; "),
      addressLocality: l.town,
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    openingHoursSpecification: l.sessions.flatMap((s) => {
      const hours = parseRange(s.time);
      return hours
        ? [{
            "@type": "OpeningHoursSpecification",
            dayOfWeek: s.days.map((d) => `https://schema.org/${DAY_MAP[d]}`),
            opens: hours[0],
            closes: hours[1],
          }]
        : [];
    }),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.name} — ${site.title}`,
        inLanguage: ["en-IN", "bn-IN"],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.fullName,
        alternateName: site.name,
        honorificPrefix: "Dr.",
        jobTitle: site.title,
        sameAs: profiles,
        url: site.url,
        image: `${site.url}/images/dr-asif-iqbal-studio-portrait.jpg`,
        telephone: site.phone.tel,
        knowsLanguage: site.languages,
        description: `${site.fullName}, ${site.degrees}, is a ${site.title} at ${hospital.name}, Malda, West Bengal, India. WBMC Reg. No. ${site.wbmcRegistration}.`,
        knowsAbout: [...specialties.map((s) => s.title), ...specialties.flatMap((s) => s.focus)],
        hasCredential: education.map((e) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: `${e.degree} (${e.field})`,
          recognizedBy: { "@type": "Organization", name: e.awardedBy },
        })),
        memberOf: { "@type": "Organization", name: membership.name },
        identifier: { "@type": "PropertyValue", propertyID: "WBMC Registration No.", value: site.wbmcRegistration },
        worksFor: {
          "@type": "Hospital",
          name: hospital.name,
          url: hospital.url,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Malda",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
        },
      },
      {
        "@type": "Physician",
        "@id": practiceId,
        name: `${site.name} — ${site.title}`,
        url: site.url,
        image: `${site.url}/images/dr-asif-iqbal-studio-portrait.jpg`,
        telephone: site.phone.tel,
        medicalSpecialty: "Orthopedic",
        founder: { "@id": personId },
        sameAs: profiles,
        hasMap: site.google.maps,
        availableService: specialties.map((s) => ({
          "@type": "MedicalProcedure",
          name: s.title,
          description: s.description,
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Malda",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        isAcceptingNewPatients: true,
        areaServed: locations.map((l) => ({ "@type": "City", name: l.town, containedInPlace: { "@type": "AdministrativeArea", name: `${l.district} district, West Bengal` } })),
        department: clinics,
      },
    ],
  };
}
