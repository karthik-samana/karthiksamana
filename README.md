# Karthik Samana — portfolio

A single-page portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Motion, GSAP and
Lenis.

**Live:** https://karthiksamana.is-a.dev (once the is-a.dev PR is merged) and https://karthiksamana.pages.dev

## How it's hosted

- **Cloudflare Pages** project `karthiksamana` serves the static site from `out/`.
- `functions/api/[[path]].ts` forwards `/api/*` over a service binding (`API`) to the **Worker**
  `karthik-samana-portfolio` (`worker/index.ts`), which holds the contact logic and all secrets. The Worker has no public
  URL (`workers_dev: false`).
- **karthiksamana.is-a.dev** is a free subdomain from [is-a.dev](https://is-a.dev): `domains/karthiksamana.json` in
  is-a-dev/register CNAMEs it to `karthiksamana.pages.dev`, and the domain is attached to the Pages project through the
  API (is-a.dev is on the Public Suffix List, so the dashboard can't add it).

## Run

```bash
npm install
npm run dev        # UI only, http://localhost:3000
npm run dev:api    # terminal 1: the contact Worker locally (reads .dev.vars)
npm run preview    # terminal 2: static build on Pages locally, bound to the local Worker
npm run typecheck  # site, Worker and Pages Function
```

For local API testing, copy `.dev.vars.example` to `.dev.vars`. It uses Cloudflare's always-pass Turnstile test secret
and `CONTACT_DRY_RUN=true`, so messages are logged instead of emailed. Build without `.env.production.local` so the site
uses the matching test site key.

## Receiving messages

Each form message arrives by email at `CONTACT_TO_EMAIL` (`skar2k23@gmail.com`, the Resend account owner; Resend's
shared `onboarding@resend.dev` sender can only deliver there until a domain you own is verified in Resend), with
Reply-To set to the visitor. Phone alerts come from the Gmail iPhone app's notifications for that inbox.

Optionally, each message also becomes a Todoist task due today: `npx wrangler secret put TODOIST_API_TOKEN`. This is
best-effort and never blocks the email. (ntfy.sh was tried and dropped: it rate-limits requests from Cloudflare Workers'
shared IPs with HTTP 429, even with an account token.)

Live logs: `npx wrangler tail karthik-samana-portfolio`.

## Deploy

Source: [github.com/karthik-samana/karthiksamana](https://github.com/karthik-samana/karthiksamana). Cloudflare account:
**skar2k23@gmail.com**. Commits use `karthiksamana@gmail.com`, set in this repo's local git config.

```bash
npm run deploy      # build the site and deploy it to Pages
npm run deploy:api  # deploy the contact Worker (only when worker/ or wrangler.jsonc changes)
```

`.env.production.local` (gitignored, see `.env.example`) holds the public Turnstile site key and
`NEXT_PUBLIC_SITE_URL=https://karthiksamana.is-a.dev`. The Turnstile widget allows `karthiksamana.is-a.dev`,
`karthiksamana.pages.dev` and `localhost`. Worker secrets: `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and optionally
`TODOIST_API_TOKEN` (set with `npx wrangler secret put <NAME>`).

The recipient and sender addresses are plain vars in `wrangler.jsonc`.

## Contact API

`POST /api/contact` with JSON `{ name, email, message, turnstileToken, website }`. The `website` field is a hidden
honeypot. The Worker rejects other origins (403), non-JSON (415), bodies over 16 KB (413), invalid fields (422 with
`fieldErrors`) and failed Turnstile checks (403). Validation rules live in `src/lib/contact.ts` and are shared by the
form and the Worker.

## Where things live

- `src/content/site.ts` — all copy and data (profile, status board, experience, projects, skills). Edit content here only.
- `src/components/sections/` — Hero, About, Experience, Projects, Skills, Contact.
- `src/components/ui/` — reusable pieces: `SplitFlap`, `TiltCard`, `CopyEmail`, `LocalTime`, `ContactForm`.
- `worker/index.ts` — the contact API Worker (Resend email, optional Todoist task).
- `functions/api/[[path]].ts` — Pages Function that forwards `/api/*` to the Worker.
- `wrangler.jsonc` — Worker config. `public/_headers` sets security and caching headers on Pages.
- `src/components/artifacts/` — the custom visual for each project, keyed by project id in `Projects.tsx`.
- `src/app/globals.css` — design tokens (`@theme`) and the split-flap styles.
- `public/karthik-samana-resume.pdf` — the downloadable résumé linked from Contact.

## Design system

| Token  | Hex       | Use                               |
| ------ | --------- | --------------------------------- |
| night  | `#0a1628` | Page background                   |
| deck   | `#112039` | Raised panels                     |
| ticket | `#ece6d6` | Primary text                      |
| fog    | `#8e9aaf` | Secondary text                    |
| amber  | `#f5b83d` | Signal accent, flaps, figures     |
| sky    | `#86b4ff` | Focus rings, secondary status     |

Type: Big Shoulders Display (display, split-flap) and Instrument Sans (body), self-hosted via Fontsource.

## Motion and accessibility

- One orchestrated moment: the split-flap name on load (hover the name to replay it).
- GSAP ScrollTrigger draws the experience route as you scroll; Lenis provides smooth scrolling.
- `prefers-reduced-motion` disables Lenis, the flaps, scroll scrubbing and panel transitions.
- Skip link, semantic landmarks, WAI-ARIA tabs with arrow/Home/End keys, accordions with `aria-expanded`, and visible focus rings throughout.
