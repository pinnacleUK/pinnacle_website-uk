# Pinnacle Study Connect UK: website

This is the marketing and enquiry site for Pinnacle Study Connect UK, built with Next.js (App Router), TypeScript, Tailwind CSS v4, Zod and Framer Motion. Project rules are in `CLAUDE.md`, and everything still to confirm is listed in `content/placeholders.md`.

## Run it locally
```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```
The site runs with no keys at all. In development, enquiries are logged to the terminal instead of being saved or emailed.

## Checks
```bash
npm run lint
npm run typecheck
npm test        # Vitest: eligibility rules, data schema, enquiry validation, etc.
npm run build
```

## Environment variables
| Variable | Needed for | Public? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, share images | yes |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp links (digits only, e.g. `447359854166`) | yes |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Emailing enquiries (Resend; verify the sending domain first) | no |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Storing enquiries | no |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Spam protection on the form (Cloudflare Turnstile) | site key yes, secret no |
| `FB_PAGE_ID`, `FB_PAGE_ACCESS_TOKEN` | "Latest updates" Facebook feed (see `docs/facebook-token.md`) | no |

In production, `/api/enquiry` needs at least one of Resend or Supabase to be configured. It succeeds if either one works, and it returns 503 if neither is configured, so the form then offers WhatsApp instead.

### Supabase setup
Run `supabase/migrations/0001_enquiries.sql` in the Supabase SQL editor. It creates the `enquiries` table with Row Level Security on and no policies, so only the server (using the service role key) can read or write it.

## Updating university data
Edit `data/universities.json` and update `lastUpdated`. `npm test` checks the file against the Zod schema in `lib/universities.ts`. Never add internal sheet fields such as regional restrictions, CAS methods, interview types, deposit details or non-accepted university lists. A university page is generated automatically for every slug.

## Switching theme
Change `THEME` in `lib/site.ts` to `"lime"`, `"red"` or `"gold"`. The colours live in `app/globals.css` under `[data-theme]`.

## Build notes
`npm run build` uses webpack (`next build --webpack`), and Tailwind runs as a PostCSS plugin (`postcss.config.mjs`). Turbopack's production build starts worker processes that connect over 127.0.0.1, and some hosts (e.g. Hostinger) block that, so the build failed there. `npm run dev` still uses Turbopack.

## Deploying to Hostinger
In hPanel go to Websites → Add Website → "Push your code, we host it", connect GitHub and pick this repo (branch `main`, Node 22, preset Next.js, output `.next`). Fill in or delete each key Hostinger reads from `.env.example`; at least `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER`. Every push to `main` redeploys.

## Deploying to Vercel
1. Push the repo to GitHub and import it in Vercel. The framework preset is detected automatically.
2. Add the environment variables above (Production and Preview), with `NEXT_PUBLIC_SITE_URL` set to the live domain.
3. Add the custom domain and verify it in Resend for sending email.
4. Fill everything in `content/placeholders.md` before announcing the site.
