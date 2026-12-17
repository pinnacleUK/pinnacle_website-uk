# Pinnacle Study Connect UK — website

Claude Code reads this file automatically. Keep it at the root of the repo and update it as decisions change.

## What this is
Marketing and lead-generation website for **Pinnacle Study Connect UK**, a London educational consultancy (112 Malvern Road, London E11 3DL). It is the UK office of **Pinnacle Consultancy Group, Bangladesh** (pinnacle-bd.com).

Main goal: get students to **message on WhatsApp or submit the enquiry form**. Every page should lead to one of those.

### Audiences, in priority order
1. **Onshore students**: already in the UK, visa ending soon, need their next course fast. This is the main audience.
2. **Applicants from Bangladesh** (and other countries) applying to UK universities.
3. **Other destinations**: students wanting the USA, Canada, Australia and so on. These are handled through the parent company; the site only captures the enquiry.

## Stack
- Next.js (App Router, latest stable) + TypeScript (strict)
- Tailwind CSS. Brand colours and fonts are theme tokens (CSS variables), never hard-coded hex values in components.
- Framer Motion for scroll reveals and enter animations. Plain CSS keyframes for loops (marquee, spinning badge, pulse).
- `next/font` for Google fonts.
- Zod for validation.
- Resend for enquiry emails. Supabase (Postgres) to store enquiries.
- Deployed on Vercel.
- Package manager: npm.

## Theme
**Chosen theme: `lime`** ← change to `red` or `gold` if the client picks another.
Implement all three as CSS-variable sets in `app/globals.css` (`[data-theme="lime"]` and so on), selected by one constant in `lib/site.ts`. Switching theme must be a one-line change.

| Token | lime | red | gold |
|---|---|---|---|
| `--ink` (dark backgrounds, text) | #0C1222 | #0E1B36 | #0E1B36 |
| `--ink-2` (cards on dark) | #151D33 | #16264A | #16264A |
| `--line-dark` | #263052 | #2A3B63 | #2A3B63 |
| `--accent` (buttons, highlights) | #C8F135 | #D7263D | #D4AF5A |
| `--on-accent` (text on accent) | #0C1222 | #FFFFFF | #0E1B36 |
| `--accent-text-on-dark` | #C8F135 | #FF6A78 | #D4AF5A |
| `--soft` (secondary highlight) | #B9A8FF | #F2C9CF | #F2C9CF |
| `--label` (section labels on light) | #5B46D6 | #C41E3A | #C41E3A |
| `--paper` (light page background) | #F5F3EE | #F5F3EE | #F5F3EE |
| Display font | Bricolage Grotesque 800 | Fraunces 600–800 | Fraunces 600–800 |
| Body font | DM Sans | DM Sans | DM Sans |

Check every text/background pair for WCAG AA contrast (4.5:1 for body text).

## Brand rules (important)
- **The logo belongs to the parent company and must not be redrawn, recoloured or altered.** Use `public/brand/pinnacle-logo-cropped.png` as-is. The header is **white** so the logo sits on white. On dark sections (footer), place the logo on a white rounded card. Ask for an SVG or transparent PNG from the client; until then use the PNG.
- Full trade name in the header area: "Pinnacle Study Connect UK", with "Part of Pinnacle Consultancy Group" where space allows.

## Design reference
`design-reference/*.html` are exported design-canvas files. **Treat them as the visual spec: layout, copy, sections, interactions and animations.** They are not runnable (they use a canvas runtime, `{{holes}}`, `<sc-for>`, `<sc-if>`). Read the markup and the `renderVals()` script at the bottom to understand behaviour, then rebuild cleanly as React components.
- `homepage-theme-lime.html` / `-red.html` / `-gold.html`: same homepage in three colourways (use the chosen theme's file).
- `eligibility-page.html`: full eligibility checker page.
- `university-page-bpp.html`: university page template (BPP as the example).
- `brand-basics.html`: logo usage, colours and type.

## Content rules (important; do not break these)
- **Never invent facts:** no made-up stats, success rates, student counts, testimonials, student names or photos, reviews or accreditations. Anything unknown stays a visible placeholder in square brackets, e.g. `[CONFIRM]`, `[ADD PHOTO]`, `[COMPANY NO.]`, collected in `content/placeholders.md`.
- **No AI-generated people.** Testimonials only from real students, with permission.
- **No false urgency** ("limited seats") unless a real deadline is given.
- Describe universities as ones students can **"apply to through us"**, not "official partners". No university logos without written permission; names in text are fine.
- **Visa wording:** "guidance" and "we guide you through the process". No guarantees ("100% visa success", "guaranteed visa").
- Fees, deposits, intakes and visa lengths can change. Show a "Last updated [DATE]" line and "confirm with us before applying" near every set of figures.
- **Never publish internal sheet fields:** regional restrictions (e.g. "Except Sylhet"), CAS methods, interview types, CAS deposit details, lists of non-accepted Bangladeshi universities. `data/universities.json` already leaves them out; keep it that way.
- UK English spelling.

## Contact details
- WhatsApp (primary CTA): **+44 7359 854166** (`NEXT_PUBLIC_WHATSAPP_NUMBER=447359854166`)
- Phone (calls only, not WhatsApp): +44 7417 482204
- Email: info@pinnaclestudyconnect.co.uk
- Address: 112 Malvern Road, London E11 3DL
- Facebook Page ID: 1058284230703084 · Instagram: @pinnaclestudyconnectuk
- Parent company: https://pinnacle-bd.com
WhatsApp links use `https://wa.me/<number>?text=<encoded prefilled message>`. Every CTA pre-fills a message describing what the student was looking at (university, intake, grades, visa end date), so counsellors get context.

## Data
- `data/universities.json` is the single source of university data.
  - `onshoreOffers[]`: offers for students already in the UK (fee, deposit, intakes, visa months, cities).
  - `bangladeshEntry[]`: entry requirements for applicants from Bangladesh (48 universities). HSC GPA is out of 5, CGPA out of 4. `maxStudyGapYears`: number, `"any"`, or `null` (not stated).
  - Entries are joined by `slug` (e.g. `bpp-university`).
- Load it through typed helpers in `lib/universities.ts` (types + Zod schema). Components never read the JSON directly.
- Eligibility logic lives in one pure function, `lib/eligibility.ts`, with unit tests (Vitest). Rules: a university matches if the student's grade ≥ minimum, IELTS ≥ minimum (IELTS "not taken" doesn't exclude), and gap ≤ max gap ("any"/null don't exclude). Sort options: easiest entry, lowest fee, A to Z.

## Pages
- `/` homepage
- `/eligibility` checker for all universities
- `/universities/[slug]`, generated with `generateStaticParams` from the data
- `/about`, `/contact`, `/privacy`
- `/api/enquiry` POST route

## Engineering conventions
- Server Components by default; `"use client"` only for interactive parts (countdown, checker, carousels, FAQ, form).
- Small components in `components/` (sections) and `components/ui/` (buttons, pills, cards).
- No secrets in client code. Server-only env vars never get a `NEXT_PUBLIC_` prefix.
- Accessibility: semantic HTML, real `<button>`/`<a>`/`<label>`, visible focus states, touch targets ≥ 44px, `aria-label` on icon-only buttons, decorative SVGs `aria-hidden`.
- **Respect `prefers-reduced-motion`:** disable autoplay, marquees, spins and scroll animations.
- Mobile first. Test at 375px, 768px and 1280px.
- Images via `next/image`. Aim for Lighthouse ≥ 90 in every category.
- Run `npm run lint`, `npm run typecheck` and `npm test` before saying a task is done.

## Commands
- `npm run dev`: local dev at http://localhost:3000
- `npm run build`: production build
- `npm run lint` / `npm run typecheck` / `npm test`
