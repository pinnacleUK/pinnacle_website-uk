# Prompts for Claude Code

Paste these into Claude Code **one phase at a time**, in order. After each phase, run the site (`npm run dev`), check it in the browser, commit to Git, then move on.

Tip: for each phase, press **Shift+Tab** to switch Claude Code to **Plan mode** first, read its plan, then approve it. This catches misunderstandings before any code is written.

---

## Phase 1 — Project setup and foundations

```
Read CLAUDE.md, then look at design-reference/ and data/universities.json so you understand the project.

Set up the project in this folder:
1. Create a Next.js app (App Router, TypeScript strict, Tailwind, ESLint, app/ at the root, no src/ folder). Keep the existing files (CLAUDE.md, design-reference/, data/, assets/, content/, .env.example). If create-next-app refuses a non-empty folder, scaffold it in a temporary folder and move the files in.
2. Move assets/pinnacle-logo-cropped.png and pinnacle-logo-full.png to public/brand/.
3. Implement the three themes (lime, red, gold) as CSS-variable sets in app/globals.css exactly as in the CLAUDE.md table, wire them into tailwind config as colours (ink, ink-2, line-dark, accent, on-accent, accent-text-on-dark, soft, label, paper), and select the theme with one constant in lib/site.ts.
4. Load fonts with next/font: DM Sans for body; Bricolage Grotesque for the lime theme and Fraunces for red/gold, exposed as a `font-display` utility.
5. Create lib/site.ts with all contact details, the WhatsApp number and a helper `whatsappLink(message: string)`.
6. Create lib/universities.ts: TypeScript types + Zod schema for data/universities.json, plus helpers getOnshoreOffers(), getBangladeshEntries(), getUniversityBySlug(slug), getAllSlugs().
7. Create lib/eligibility.ts as a pure function implementing the rules in CLAUDE.md, with Vitest unit tests covering: grade too low, IELTS too low, IELTS not taken, gap limits ("any", null, number), and each sort order.
8. Build the shared layout: a sticky white Header with the official logo (unchanged), nav (Home, Universities, Check eligibility, Contact) and a "WhatsApp us" button; a mobile menu; the Footer from the design reference (logo on a white card on the dark background); and a floating WhatsApp button.
9. Add npm scripts: typecheck, test. Make sure lint, typecheck, test and build all pass.

Don't build page sections yet. Show me the file structure when you're done.
```

---

## Phase 2 — Homepage

```
Build the homepage (app/page.tsx) to match design-reference/homepage-theme-<CHOSEN THEME>.html section by section, using the theme tokens (no hard-coded colours). Use the content from the reference file and content/site-content.md.

Sections, in order:
1. Hero: "Staying or arriving?" headline with the rolling university name (BPP. / ULaw. / Arden.), subtext, two CTAs, pill badges, and the Visa Countdown card (date input → days left with colour-coded message; the WhatsApp button pre-fills the visa end date and days left). Include the spinning circular badge and floating tags.
2. The two crossed scrolling tapes (university names / selling points), with opposite directions.
3. Numbers grid.
4. "What we do": four service cards with hover effect.
5. Partner universities carousel: horizontal scroll-snap row, auto-advances every 3.2s, pauses on hover/touch/focus, prev/next buttons, "01 / 15" counter and progress bar. First 3 cards are the onshore offers, then 12 universities from bangladeshEntry (same list as the reference). Each card has its own pre-filled WhatsApp link.
6. How it works: 5 steps with the growing line.
7. About Pinnacle with the trust pills and photo placeholders.
8. Student stories: placeholder cards only (no invented quotes).
9. "Where do you qualify?" compact eligibility checker: Master's/Bachelor's toggle, GPA, IELTS, study gap, live match count, results as an auto-scrolling horizontal carousel, link to /eligibility. Use lib/eligibility.ts.
10. "Beyond the UK" destinations section: selectable country pills that change the WhatsApp CTA text and pre-filled message. Show a visible [CONFIRM DESTINATIONS WITH THE PARENT COMPANY] note.
11. Latest updates: 3 placeholder post cards for now (Phase 5 connects Facebook).
12. Enquiry section: UK / abroad switch and form UI (name, phone, visa end date OR country, qualification, IELTS optional, intake), client-side validation and success state. Don't submit anywhere yet; leave a TODO for Phase 4.
13. FAQ accordion.

Animations: hero entrance stagger, Framer Motion whileInView reveals, CSS keyframe loops, hover effects. Everything must respect prefers-reduced-motion.
Make it fully responsive (375 / 768 / 1280). Run lint, typecheck, test and build at the end.
```

---

## Phase 3 — Eligibility page and university pages

```
1. Build /eligibility to match design-reference/eligibility-page.html: hero with live count, sticky filter bar (level toggle, GPA/CGPA, IELTS, study gap, intake, sort), search box, reset, results grid of 12 with "Show more", empty state, and the "Send my results on WhatsApp" CTA that includes the student's grades and top 5 matches. Keep filter state in the URL query string so results can be shared.
2. Build /universities/[slug] as one template matching design-reference/university-page-bpp.html, generated for every university with generateStaticParams. Show onshore offer details only if the slug has an onshoreOffers entry, and Bangladesh requirements only if it has a bangladeshEntry. Include the "Could you get into X?" quick check (using lib/eligibility.ts for that one university), the "Two ways in" UK/Bangladesh switch where both exist, application steps, and "You might also like" with 2 similar universities. Course chips and the campus photo stay as visible placeholders.
3. Add generateMetadata for each university page (title, description, Open Graph).
4. Link university cards across the site to their pages.
Run lint, typecheck, test and build.
```

---

## Phase 4 — Enquiry form backend

```
Connect the enquiry form to a backend:
1. app/api/enquiry/route.ts (POST): validate with a shared Zod schema (same schema used on the client), reject spam with a hidden honeypot field and Cloudflare Turnstile (verify the token server-side), and rate-limit by IP (simple in-memory or Upstash if available).
2. Save each enquiry to Supabase table `enquiries` (give me the SQL migration: id, created_at, where (uk/abroad), name, phone, email, visa_end_date, country, qualification, ielts, intake, source_page, status default 'new'). Enable RLS with no public policies; insert using the service role key on the server only.
3. Send an email with Resend to ENQUIRY_TO_EMAIL. Subject like "New enquiry: <name> (Onshore · visa ends in 34 days)". Set replyTo to the student's email if given. Plain, readable body.
4. If Supabase or Resend fails, still return a clear error to the user and log it; never lose the enquiry silently.
5. Update the form: loading state, success state, error state with a WhatsApp fallback link.
6. Add a link to /privacy under the submit button.
Use the env vars in .env.example. Tell me exactly which accounts/keys I need to create.
```

---

## Phase 5 — Facebook posts feed

```
Replace the placeholder "Latest updates" cards with the latest 3 posts from the Facebook Page (ID in CLAUDE.md):
1. lib/facebook.ts: server-only fetch from the Graph API /{page-id}/posts with fields message, created_time, full_picture, permalink_url, using FB_PAGE_ACCESS_TOKEN. Revalidate every hour (ISR).
2. Show image, date, first ~100 characters of the message as the title, and link to the post on Facebook.
3. If the token is missing or the request fails, render the 3 placeholder cards instead (never crash the page).
4. Write short instructions in docs/facebook-token.md for getting a long-lived Page access token.
```

---

## Phase 6 — SEO, legal and launch prep

```
Prepare for launch:
1. Site-wide metadata, favicon/app icons from the logo, Open Graph image (generated with next/og using the theme), app/sitemap.ts, app/robots.ts.
2. JSON-LD schema: EducationalOrganization on the homepage (name, address, phone, sameAs links), and BreadcrumbList on university pages.
3. /privacy page template covering what the form collects, why, where it's stored (Supabase, Resend), how long, and how to request deletion. Mark anything legal I must confirm as [CONFIRM].
4. /about and /contact pages (contact page: details, map link to 112 Malvern Road E11 3DL, form).
5. Add Vercel Analytics (no cookie banner needed). Do NOT add Google Analytics or the Meta Pixel unless I ask; if I do, add a cookie consent banner that blocks them until consent.
6. Collect every remaining [PLACEHOLDER] in the codebase into content/placeholders.md with file locations.
7. Run a final accessibility pass (contrast, focus states, alt text, labels, reduced motion) and a Lighthouse-style review, and fix issues.
8. Write a README.md: setup, env vars, how to update university data, how to switch theme, how to deploy on Vercel.
```

---

## Useful follow-up prompts

- "Compare the homepage at http://localhost:3000 with design-reference/homepage-theme-lime.html and list visual differences, then fix them."
- "The <section name> looks wrong on mobile (375px). Fix the layout without changing desktop."
- "Update data/universities.json: <paste changes>. Then check every page still builds."
- "Switch the theme to red and check contrast on every section."
- "Review the whole project for security issues: env vars, API route, input validation, spam protection."
