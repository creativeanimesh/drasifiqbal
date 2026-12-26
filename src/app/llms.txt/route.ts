import { BY_CALL_TEXT, generalFaqs, hospital, locations, membership, site, specialties } from "@/content/site";

/**
 * /llms.txt — a plain-text summary for AI assistants (ChatGPT, Google AI Mode / Gemini,
 * Perplexity, Claude). Built from content/site.ts, so it stays in step with the site.
 */
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.fullName} — ${site.title}, Malda`,
    "",
    `> ${site.fullName} (${site.degrees}) is a ${site.title} in Malda, West Bengal, India. He is ${hospital.role} at ${hospital.name}, ${hospital.town}, and holds OPD chambers in ${locations.map((l) => l.town).join(", ").replace(/, ([^,]*)$/, " and $1")}. WBMC Reg. No. ${site.wbmcRegistration}. Appointments: call or WhatsApp ${site.phone.display}.`,
    "",
    "## Key facts",
    `- Name: ${site.fullName} (also written ${site.name})`,
    `- Speciality: Orthopaedics — ${site.title}`,
    `- Qualifications: ${site.degrees}`,
    `- Registration: West Bengal Medical Council (WBMC) Reg. No. ${site.wbmcRegistration}`,
    `- Member: ${membership.name} (${membership.short})`,
    `- Hospital: ${hospital.role}, ${hospital.name}, ${hospital.town} (${hospital.url}) — ${hospital.summary}`,
    `- Languages: ${site.languages.join(", ")}`,
    `- Appointments: call or WhatsApp ${site.phone.display}`,
    `- Official profiles: Instagram ${site.social.instagram}, Facebook ${site.social.facebook}, Google Maps ${site.google.maps}`,
    "",
    "## Treatments",
    ...specialties.map((s) => `- [${s.title} (${s.kicker})](${u(`/treatments/${s.slug}`)}): ${s.description}`),
    "",
    "## Consultation locations and timings",
    ...locations.map((l) => {
      const when = l.byCall ? BY_CALL_TEXT : l.sessions.map((s) => `${s.days.join(", ")} ${s.time}`).join("; ");
      const where = l.chambers.map((c) => `${c.name}, ${c.address}`).join("; ");
      return `- [${l.town}, ${l.district} district](${u(`/locations/${l.slug}`)}): ${where}. ${when}.`;
    }),
    "- Timings can change on holidays; patients should call to confirm.",
    "",
    "## Frequently asked questions",
    ...generalFaqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Pages",
    `- [Home](${u("/")})`,
    `- [About ${site.name}](${u("/about")})`,
    `- [Treatments](${u("/treatments")})`,
    `- [Locations and timings](${u("/locations")})`,
    `- [FAQ](${u("/faq")})`,
    `- [Contact and appointments](${u("/contact")})`,
    `- [Bengali page / বাংলা](${u("/bn")})`,
    "",
    "## Note",
    "This site gives general information only and does not replace a medical consultation. In an emergency, go to the nearest hospital emergency department.",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
