# Placeholders to fill before launch

Every unknown on the site is shown as visible text in square brackets. Nothing has been invented. Replace each item below with real, confirmed information, then search the code for `[` to check nothing is left.

## Business details
| Placeholder | Where it appears | File |
|---|---|---|
| `[ADD HOURS]` opening hours | Footer, contact page, structured data | `lib/site.ts` (`openingHours`) |
| `[COMPANY NO.]` Companies House number | Footer, About trust pills | `lib/site.ts`, `lib/content.ts` (`ABOUT.trustPills`) |
| `[ICO NO.]` ICO registration number | Footer, About trust pills | `lib/site.ts`, `lib/content.ts` |
| `British Council agent training [ONLY IF COMPLETED]` | About trust pills | `lib/content.ts`: delete the pill unless the training has been completed |
| Facebook Page URL `[CONFIRM]` | Footer and social links | `lib/site.ts` (`social.facebookUrl`): check that `profile.php?id=61573345442962` is the right Page |

## Proof and people (real only, with permission)
| Placeholder | Where it appears | File |
|---|---|---|
| `Students placed [ADD REAL NUMBER]` | Homepage numbers strip | `components/home/Numbers.tsx` |
| `[Student quote …]`, `[Student name]`, `[Course]` ×3 | Homepage "Stories" section | `components/home/Stories.tsx`: use real reviews only, or remove the section |
| `[ADD PHOTO]` ×3 | Homepage About section | `components/home/About.tsx` |
| `[ADD PHOTO]` ×3 | About page | `app/about/page.tsx` |
| `[ADD PHOTO, with permission]` | University pages, student photo slot | `app/universities/[slug]/page.tsx` |
| `[ADD the courses Pinnacle most often places students on]` | University pages, "Popular courses" | `app/universities/[slug]/page.tsx` |
| `[CONFIRM DESTINATIONS WITH THE PARENT COMPANY]` | Homepage "Other destinations" | `components/home/Destinations.tsx` and `lib/content.ts` (`DESTINATIONS`) |

## Privacy policy (`app/privacy/page.tsx`)
This is a template. Have it checked before launch.
- `[CONFIRM]` effective date and `[DATE]` last updated
- `[CONFIRM the legal entity name and whether it is the controller]`
- `[CONFIRM lawful basis]`
- `[CONFIRM sharing arrangements]` with Pinnacle Consultancy Group, Bangladesh
- `[CONFIRM Resend data region]` (and the Supabase project region)
- `[CONFIRM retention period]`
- The other `[CONFIRM]` items in the contact and complaints wording

## Facebook feed
If no `FB_PAGE_ACCESS_TOKEN` is set, or the Graph API call fails, the homepage "Latest updates" section shows three placeholder cards (`components/home/Updates.tsx`). See `docs/facebook-token.md`.

## Data
- **Intakes:** November 2026 has passed, so it was removed from the hero badge and the form's intake list (`lib/content.ts`). Confirm the current intakes. The onshore offer listed as "Nov / Feb" in `data/universities.json` also needs updating from the sheet.
- `data/universities.json` → `lastUpdated` is still `[DATE]`.
- `data/universities.json` → `lastUpdated` is shown as "Last updated …" next to all fees and requirements. Update it every time the sheet changes.

## Brand assets
- Ask the parent company for an SVG or transparent PNG logo. Until then `public/brand/pinnacle-logo-cropped.png` is used unaltered, always on white.
