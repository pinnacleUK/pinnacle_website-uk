# Start here: building the Pinnacle site with Claude Code in VS Code

## 1. Install (one time)
- **Node.js 20 LTS or newer**: nodejs.org. Check with `node -v`.
- **Git**: git-scm.com. Check with `git --version`.
- **VS Code** + the **Claude Code extension** (search "Claude Code" in the Extensions panel, publisher Anthropic). Sign in with your Claude account when it asks.
- **GitHub account**: for the code. Create the repo under an account or organisation the client can access, not only your personal one.

## 2. Set up the folder
1. Unzip this kit and rename the folder to `pinnacle-website`.
2. Open it in VS Code (File › Open Folder).
3. In the VS Code terminal:
   ```
   git init
   ```
4. Open the Claude Code panel (Claude icon in the sidebar, or Ctrl+Esc).

Claude Code reads `CLAUDE.md` automatically. It contains the brand rules, theme colours, content rules, data format and contact details, so you don't have to repeat them in prompts.

**Before Phase 1:** open `CLAUDE.md` and set the chosen theme (`lime`, `red` or `gold`) on the "Chosen theme" line.

## 3. Build in phases
Open `PROMPTS.md` and paste the prompts **one phase at a time**:

| Phase | What you get | Accounts needed |
|---|---|---|
| 1 | Next.js project, themes, fonts, data helpers, header, footer | none |
| 2 | Full homepage with animations | none |
| 3 | Eligibility page + a page per university | none |
| 4 | Working enquiry form → email + database | Resend, Supabase, Cloudflare Turnstile |
| 5 | Live Facebook posts | Meta Page access token |
| 6 | SEO, privacy page, launch prep | Vercel |

After each phase:
1. Run `npm run dev` and check http://localhost:3000 on desktop and in mobile view (F12 › device toolbar).
2. If something's off, tell Claude Code exactly what and where (a screenshot helps; you can paste images into the panel).
3. Commit: `git add -A && git commit -m "Phase X: ..."`.

Tips:
- Use **Plan mode** (Shift+Tab) at the start of each phase. Read the plan before approving.
- Keep each request focused. Smaller prompts give better results than "fix everything".
- If a session gets long and confused, start a new conversation. `CLAUDE.md` gives it the context again.
- `create-next-app`'s default `.gitignore` ignores `.env*`, which also hides `.env.example`. Add a line `!.env.example` so it stays in Git. Never commit `.env.local`.

## 4. Accounts to create (use the company email)
- **Resend** (resend.com): email sending. Add the domain pinnaclestudyconnect.co.uk and add its DNS records where the domain is managed. Until the domain is verified, you can only send test emails to your own address.
- **Supabase** (supabase.com): stores enquiries. Create a project in the London region (eu-west-2) for UK data.
- **Cloudflare Turnstile** (cloudflare.com): free spam protection for the form.
- **Vercel** (vercel.com): hosting. Import the GitHub repo, add the env vars, and connect the domain.
- **Meta**: a long-lived Page access token for the Facebook feed (Phase 5 writes instructions in `docs/facebook-token.md`).

Put all keys in `.env.local` locally and in Vercel › Project › Settings › Environment Variables.

## 5. What's in this kit
```
CLAUDE.md                 project rules, read automatically by Claude Code
PROMPTS.md                the 6 phase prompts + follow-up prompts
START-HERE.md             this file
.env.example              environment variables needed
data/universities.json    onshore offers + Bangladesh entry requirements (48 universities)
content/site-content.md   approved copy, FAQs, and what's still needed from the client
design-reference/         the canvas designs, exported as HTML (visual spec)
assets/                   official logo (full + cropped), ULaw Facebook poster
```

## 6. Before launch: still needed from the client
See the bottom of `content/site-content.md`. The site can be built without these, but it shouldn't go live until the `[CONFIRM]` and `[ADD …]` placeholders are filled in. Phase 6 lists them all in `content/placeholders.md`.
