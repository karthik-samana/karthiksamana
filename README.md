# Karthik Samana — portfolio

A single-page portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Motion, GSAP and
Lenis. Hosted on Cloudflare Workers: static files from `out/`, plus one Worker route, `/api/contact`, which sends contact
form messages through Resend and checks for spam with Cloudflare Turnstile.

## Run

```bash
npm install
npm run dev        # UI only, http://localhost:3000 (the contact form needs the Worker, see preview)
npm run preview    # static build + Worker on the Cloudflare runtime, http://localhost:8787
npm run typecheck  # site and Worker
```

For `preview`, copy `.dev.vars.example` to `.dev.vars`. It uses Cloudflare's always-pass Turnstile test keys and
`CONTACT_DRY_RUN=true`, so messages are logged in the terminal instead of emailed.

## Receiving messages

Live at **https://karthik-samana-portfolio.skar2k23.workers.dev**. Each form message:

- arrives by email at `CONTACT_TO_EMAIL` (`skar2k23@gmail.com`, the Resend account owner; Resend's shared
  `onboarding@resend.dev` sender can only deliver there until a custom domain is verified in Resend), with Reply-To set to
  the visitor;
- pushes a notification to the **ntfy** iPhone app (secret `NTFY_TOPIC`; the topic is kept in the gitignored
  `.ntfy-topic.local`);
- optionally becomes a Todoist task due today, if you set `npx wrangler secret put TODOIST_API_TOKEN`.

Notifications are best-effort and never block the email. To watch requests live: `npx wrangler tail`.

## Deploy to Cloudflare

Source: [github.com/karthik-samana/karthiksamana](https://github.com/karthik-samana/karthiksamana). Cloudflare account:
**skar2k23@gmail.com** (sign in with this when `wrangler login` opens the browser). Commits use
`karthiksamana@gmail.com`, set in this repo's local git config.

1. **Resend:** sign up at resend.com **with karthiksamana@gmail.com** and create an API key. Without your own domain,
   Resend's `onboarding@resend.dev` sender can only deliver to the address you signed up with, which is all this form
   needs.
2. **Turnstile:** in the Cloudflare dashboard, go to Turnstile and add a widget. Add `localhost` and your
   `*.workers.dev` hostname (and any custom domain later). Copy the site key and secret key.
3. Create `.env.production.local` (see `.env.example`):
   ```
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site key>
   NEXT_PUBLIC_SITE_URL=https://karthik-samana-portfolio.<your-subdomain>.workers.dev
   ```
4. Log in and add the secrets once:
   ```bash
   npx wrangler login
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```
5. `npm run deploy`. Logs are visible under Workers > karthik-samana-portfolio > Logs.

**Or deploy on every push:** in the dashboard, open Workers & Pages > karthik-samana-portfolio > Settings > Builds and
connect the GitHub repo. Set the build command to `npm run build`, the deploy command to `npx wrangler deploy`, and add
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `NEXT_PUBLIC_SITE_URL` as build variables. The two secrets from step 4 stay as
they are.

The recipient and sender addresses are plain vars in `wrangler.jsonc`. With a custom domain later, verify it in Resend
and change `CONTACT_FROM_EMAIL` to something like `Portfolio <hello@yourdomain.com>`.

## Contact API

`POST /api/contact` with JSON `{ name, email, message, turnstileToken, website }`. The `website` field is a hidden
honeypot. The Worker rejects other origins (403), non-JSON (415), bodies over 16 KB (413), invalid fields (422 with
`fieldErrors`) and failed Turnstile checks (403). Validation rules live in `src/lib/contact.ts` and are shared by the
form and the Worker.

## Where things live

- `src/content/site.ts` — all copy and data (profile, status board, experience, projects, skills). Edit content here only.
- `src/components/sections/` — Hero, About, Experience, Projects, Skills, Contact.
- `src/components/ui/` — reusable pieces: `SplitFlap`, `TiltCard`, `CopyEmail`, `LocalTime`, `ContactForm`.
- `worker/index.ts` — the Cloudflare Worker (contact API, falls through to static assets).
- `wrangler.jsonc` — Worker and static assets config. `public/_headers` sets security and caching headers.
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
