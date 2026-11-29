# drasifiqbal.in — Dr. Asif Iqbal, Consultant Orthopaedic Surgeon

Single-page portfolio website built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit content

**All doctor information is in [`src/content/site.ts`](src/content/site.ts).** Every fact there comes from the doctor's profile sheet (`_source/data.pdf`). Nothing has been invented.

### Details still to be supplied

Each of these is `null` in `site.ts` and shows as a dashed "to be updated" tag on the site, or stays hidden until filled in:

| Item | Field in `site.ts` | Shown as |
| --- | --- | --- |
| MS (Ortho) institution & year | `education[0].details` | "Institution & year to be updated" |
| MBBS college & year | `education[1].details` | "Institution & year to be updated" |
| WBMC registration number | `site.wbmcRegistration` | "To be updated" |
| Email address | `site.email` | hidden until set |
| Facebook / Instagram / YouTube | `site.social.*` | icon hidden until set (no dummy links) |
| Samadhan Diagnostics days & timings | `chambers[4].days` / `.time` | "please call to confirm" |
| Certifications, awards, fellowships | `achievements` | section hidden until entries are added |
| Exact chamber addresses | `chambers[].mapQuery` | map links search by chamber name + town |

The care-philosophy quote in the About section is written copy. Please have Dr. Iqbal approve or replace it.

## Brand system

- **Logo (A·I monogram):** a slanted stroke with a crossbar forms the "A". The upright "I" is two bone segments meeting at a brass joint node, a quiet orthopaedic reference.
  - React: `src/components/brand/Logo.tsx` (`<Logo />`, `<LogoMark />`)
  - Files in `public/brand/`: `logo-horizontal.svg` (light backgrounds), `logo-horizontal-light.svg` (dark backgrounds), `logo-mark.svg`, `logo-mark-light.svg`, `logo-mark-round.svg` (social avatar), `favicon.svg`
  - The horizontal lockups use live text set in Fraunces / Manrope. For print (visiting cards), open them in a tool that has those Google Fonts installed, or convert the text to outlines.
- **Colours** (`src/app/globals.css`): Ink `#0E1B2B`, Bone `#F6F2EB`, Paper `#FBF9F5`, Pine `#1E5B57`, Brass `#B3884F`.
- **Type:** Fraunces (display serif) and Manrope (text), loaded through `next/font`.

## Photography

- `public/images/dr-asif-iqbal-hero.jpg` is the hero portrait. It was generated with Google Flow (Nano Banana) using his original photos `01.jpeg` and `08.jpeg` as identity references, then cropped to remove the generator's watermark. The alternates are in `_source/ai-enhanced/`.
- The About and Experience sections use his original, unedited photos.
- The original photos and `data.pdf` are kept in `_source/`.

## SEO

Includes metadata, a canonical URL, Open Graph and Twitter cards with a generated 1200×630 image, `sitemap.xml`, `robots.txt`, a web manifest, favicon and Apple icon. Schema.org JSON-LD (`src/lib/structured-data.ts`) contains Person, Physician and MedicalClinic entries (with opening hours), built only from verified data.

## Appointment form

There is no backend. The form validates the input, then opens WhatsApp with a pre-filled message to the helpline (+91 76999 68449). Nothing is stored on the website.

## Pages

| URL | Purpose |
| --- | --- |
| `/` | Home: overview of every section |
| `/about` | Full profile, qualifications, experience |
| `/treatments` | All four specialities |
| `/treatments/trauma-fracture-care`, `/arthroscopy`, `/joint-replacement`, `/spine-care` | One page per treatment, with conditions, when to see a doctor, how care works, and FAQs |
| `/locations` | All consultation days and timings |
| `/locations/malda`, `/samsi`, `/chanchal` | Local SEO page per town ("Orthopaedic doctor in …") |
| `/faq` | General patient questions |
| `/contact` | Appointment enquiry (via WhatsApp), call and WhatsApp |

Treatment and location content lives in `src/content/site.ts` (`specialties`, `locations`, `generalFaqs`). Each page has a unique title, description, canonical URL and Open Graph data (`src/lib/seo.ts`), plus BreadcrumbList JSON-LD. Treatment pages also carry MedicalWebPage and FAQPage data, location pages carry MedicalClinic data, and `/faq` carries FAQPage data.
