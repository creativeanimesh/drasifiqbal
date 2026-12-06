# drasifiqbal.in — Dr. Asif Iqbal, Joint Replacement & Arthroscopic Surgeon

Multi-page website (English + Bengali at `/bn`) built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit content

**All doctor information is in [`src/content/site.ts`](src/content/site.ts).** Every fact there comes from the doctor's profile sheet (`_source/data.pdf`). Nothing has been invented.

Bengali text lives in [`src/content/bn.ts`](src/content/bn.ts) — keep it in step with `site.ts`. Hospital (DMR Mercy), chamber names and WBMC Reg. No. 79143 came from the client in Dec 2026.

### Details still to be supplied

Each of these is `null` in `site.ts` and shows as a dashed "to be updated" tag on the site, or stays hidden until filled in:

| Item | Field in `site.ts` | Shown as |
| --- | --- | --- |
| MS (Ortho) institution & year | `education[0].details` | "Institution & year to be updated" |
| MBBS college & year | `education[1].details` | "Institution & year to be updated" |
| Email address | `site.email` | hidden until set |
| Facebook / Instagram / YouTube | `site.social.*` | icon hidden until set (no dummy links) |
| Certifications, awards, fellowships | `achievements` | section hidden until entries are added |

The care-philosophy quote in the About section is written copy. Please have Dr. Iqbal approve or replace it.

## Brand system

- **Logo (Concept A — "The Joint Line"):** a bold A divided by one curved gap, the surface where two bones meet in a joint, with a gold kneecap dot resting in the joint. Approved from the ChatGPT logo round (`_source/logo-final-concept-A/`, including the client PDF).
  - React: `src/components/brand/Logo.tsx` (`<Logo />`, `<LogoMark />`); server images use `src/lib/brand-svg.ts`
  - Files in `public/brand/`: `logo-horizontal.svg`, `logo-horizontal-light.svg`, `logo-mark.svg`, `logo-mark-light.svg`, `logo-mark-round.svg`, `favicon.svg`
