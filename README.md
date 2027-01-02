# Nwakor Uche — Developer Portfolio

A production-ready, dark-themed editorial portfolio for **Nwakor Uche**, Full-Stack Software
Developer | Blockchain & Web3 Specialist. Built with **Next.js (App Router)**, **TypeScript**, and
**Tailwind CSS**.

The site is designed to be credible to engineering recruiters, freelance clients and Web3
ecosystem teams: every project description, technology claim and achievement is grounded in public
repository sources, with explicit scope notes wherever a project is a prototype, testnet-only, or
has paused features.

---

## Highlights

- **Editorial dark UI** — lifted charcoal surfaces and high-contrast warm off-white type
  (all text ≥ 6.5:1 against backgrounds), a single restrained amber accent, hairline grid
  architecture, IBM Plex Sans / Mono + Instrument Serif typography, and carefully scoped glass
  surfaces. No generic gradient blobs or decorative clutter.
- **Complete section flow** — Hero, About, Technical Skills, Featured Projects (with category
  filters), Experience & Achievements, live GitHub integration, and Contact.
- **Dedicated project pages** — `/projects/[slug]` for all seven featured repositories, with
  overview, engineering case studies (for PowerCircle, ComputeMesh and Stellar Sentinel),
  highlights, architecture tables, verified scope/limits, stack and source links.
- **Real screenshot support** — `npm run screenshots` captures the live deployments with
  Playwright and wires them into the cards and detail pages; labelled schematics remain as
  honest fallbacks until captures are supplied.
- **Working CV download** — serves a real one-page, source-verified PDF from
  `public/cv/nwakor-uche-cv.pdf` (replaceable with your own CV; see below).
- **Functional contact form** — server-side validation, honeypot, minimum-fill-time check,
  per-IP rate limiting, optional Cloudflare Turnstile, optional Resend/webhook delivery, and a
  pre-filled `mailto:` handoff when no mail provider is configured.
- **Dynamic GitHub data with fallback** — fetches `api.github.com` on the server with 30-minute
  caching; falls back to a checked-in snapshot (2027-01-01) if GitHub is unreachable or rate-limited.
- **Accessible & SEO-ready** — semantic landmarks, skip link, keyboard-operable menu and filters,
  `aria-*` states, `prefers-reduced-motion` support, metadata, Open Graph image, JSON-LD Person
  schema, `sitemap.xml`, and `robots.txt`.

---

## Credibility policy

This codebase intentionally **does not invent** employment history, academic qualifications,
awards, grants, production financial deployments, or unverified contact details:

- The email address (`nwakoruche192@gmail.com`) is taken from the public GitHub profile, and
  the LinkedIn link points to the confirmed profile
  (`https://www.linkedin.com/in/nwakor-u-6a7081285/`) configured in `src/data/site.ts`.
- Project cards use architectural **schematics labelled as such** until genuine captures are
  added via `npm run screenshots`; no fake screenshots are generated. The real PowerCircle
  badge and PactFi mark from their repositories are used where available.
- Only original (non-fork) repositories are presented as authored work.
- Skills listed in `src/data/skills.ts` appear in public repository manifests, source files or
  documented deployments. Docker and Linux were omitted because they could not be verified
  against the public projects.

---

## Featured projects

| Project                                                               | Category          | Verified status                                                                                         |
| --------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------- |
| [PowerCircle](https://github.com/uche102/Powercircle)                 | Full-Stack        | Active household energy planner; marketplace/payment flows paused; optional Stellar Testnet plan anchor |
| [ComputeMesh](https://github.com/uche102/ComputeMesh)                 | Web3 & Chain      | C++20 TAP-02 circuit engine + GenLayer verifier deployed on Studionet                                   |
| [NexusFi](https://github.com/uche102/NexusFi)                         | Web3 & Chain      | Testnet-only GenLayer-governed lending prototype; Phase 1 locally tested                                |
| [Insurance Evaluator](https://github.com/uche102/insurance-evaluator) | Web3 & Chain      | Deployment-preparation build; payout settlement disabled                                                |
| [Stellar Sentinel](https://github.com/uche102/stellar-sentinel)       | Developer Tooling | Open-source Soroban observability indexer + live dashboard                                              |
| [LockedIn](https://github.com/uche102/LockedIn)                       | Web3 & Chain      | X Layer × Pump.fun Post-Quantum Season hackathon entry; testnet contracts                               |
| [PactFi](https://github.com/uche102/pactfi)                           | Web3 & Chain      | Open-source Soroban cooperative savings protocol; testnet only                                          |

---

## Local development

**Requirements:** Node.js 20.9+ (22+ recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). All environment variables are optional for
local development.

### Available scripts

| Script                           | Purpose                                                                                         |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`                    | Start the Next.js development server on `0.0.0.0:3000`                                          |
| `npm run build`                  | Create an optimised production build                                                            |
| `npm run start`                  | Serve the production build on `0.0.0.0:3000`                                                    |
| `npm run typecheck`              | Run TypeScript checks with no emit                                                              |
| `npm run format`                 | Format source files with Prettier                                                               |
| `npm run screenshots`            | Capture real deployment screenshots with Playwright (see `public/images/screenshots/README.md`) |
| `python3 scripts/generate-cv.py` | Regenerate the included source-verified CV PDF                                                  |

### Project structure

```text
src/
├── app/
│   ├── api/contact/route.ts     # Validated, spam-protected contact endpoint
│   ├── api/github/route.ts      # Cached GitHub snapshot endpoint
│   ├── projects/[slug]/page.tsx # Static project detail pages (SSG)
│   ├── globals.css              # Tailwind v4 theme, typography, motion rules
│   ├── layout.tsx               # Metadata, JSON-LD, header, footer, skip link
│   ├── opengraph-image.tsx      # Dynamic OG image
│   ├── robots.ts / sitemap.ts   # Search metadata
│   └── page.tsx                 # Portfolio home page
├── components/
│   ├── about/ hero/ skills/ projects/ experience/ github/ contact/
│   ├── layout/                  # SiteHeader, SiteFooter, SectionHeading
│   └── ui/                      # Reveal, SocialLinks, BrandIcons
├── data/                        # Curated, verified content and GitHub snapshot
├── lib/                         # GitHub fetcher, validation, rate limiting
└── types/index.ts
public/
├── cv/                          # Downloadable CV PDF + replacement notes
└── images/                      # Real project logos + optional screenshots/
scripts/generate-cv.py           # Zero-dependency PDF CV generator
scripts/capture-screenshots.mjs  # Playwright screenshot helper
```

---

## Configuration

Copy `.env.example` to `.env.local` and set only what you need:

| Variable                         | Required               | Purpose                                                                                                               |
| -------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Production recommended | Canonical URL for metadata, sitemap and Open Graph. Defaults to `VERCEL_URL` on Vercel, else `http://localhost:3000`. |
| `NEXT_PUBLIC_LINKEDIN_URL`       | No                     | Overrides the confirmed LinkedIn profile URL in `src/data/site.ts` across Hero, Contact and JSON-LD.                  |
| `GITHUB_TOKEN`                   | No                     | Raises GitHub API limit from 60 to 5,000 requests/hour. Never prefix with `NEXT_PUBLIC_`.                             |
| `CONTACT_TO_EMAIL`               | For email delivery     | Destination inbox for contact messages.                                                                               |
| `CONTACT_FROM_EMAIL`             | For Resend             | Verified sender address in Resend, e.g. `Portfolio <hello@yourdomain.com>`.                                           |
| `RESEND_API_KEY`                 | For email delivery     | Enables sending via [Resend](https://resend.com). Requires `CONTACT_TO_EMAIL`.                                        |
| `CONTACT_WEBHOOK_URL`            | Alternative delivery   | POSTs `{ name, email, message }` to your own endpoint instead of Resend.                                              |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional               | Cloudflare Turnstile site key for visible bot check.                                                                  |
| `TURNSTILE_SECRET_KEY`           | Optional               | Cloudflare Turnstile secret key. Required if the site key is set.                                                     |

### Contact form behaviour

1. **Spam protection:** a hidden honeypot field (silently drops bots), a 2-second minimum
   fill-time check, a 5-requests-per-10-minutes per-IP rate limit, and optional Turnstile.
2. **Validation:** name (2–80 chars), email format, message (10–2,000 chars), checked on both
   client and server.
3. **Delivery:**
   - With `RESEND_API_KEY` + `CONTACT_TO_EMAIL` → sends an email with `reply_to` set to the sender.
   - With `CONTACT_WEBHOOK_URL` → forwards validated JSON to your endpoint.
   - With neither → returns a validated `mailto:` link that the UI presents as an "Open email app"
     button. Messages are never silently discarded.

### Replacing the CV

Replace `public/cv/nwakor-uche-cv.pdf` with your own PDF using the same filename, or update
`cvUrl` in `src/data/site.ts`. See `public/cv/README.md`. The included PDF is generated by
`scripts/generate-cv.py` and contains only verified project and skill facts.

---

## Deploying to Vercel

1. Push this repository to GitHub (already available at
   [github.com/uche102/PortFolio](https://github.com/uche102/PortFolio)).
2. In the [Vercel Dashboard](https://vercel.com/new), choose **Add New → Project** and import
   `uche102/PortFolio`.
3. Vercel auto-detects **Next.js**. Recommended settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** leave default (`.next`)
   - **Install Command:** `npm install`
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://your-domain.com`)
   - `NEXT_PUBLIC_LINKEDIN_URL` = your LinkedIn profile URL (already defaults to your confirmed profile in code)
   - `GITHUB_TOKEN` = optional token for higher GitHub API limits
   - `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL` + `RESEND_API_KEY` (or `CONTACT_WEBHOOK_URL`)
     to receive contact messages by email
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` if using Turnstile
5. Click **Deploy**. After deployment, add a custom domain under **Project → Settings → Domains**
   and update `NEXT_PUBLIC_SITE_URL` if you do.
6. Verify `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/api/github`, and a contact test
   submission on the live URL.
7. In **Project → Settings → Deployment Protection**, turn off **Vercel Authentication** if you
   want all `*.vercel.app` aliases to be publicly viewable (custom domains bypass it by default).
   In **Project → Settings → Git**, enable automatic deployments from GitHub pushes if desired,
   and consider adding `GITHUB_TOKEN` to avoid unauthenticated API rate limits.

> The homepage and project pages are statically generated and revalidated every 30 minutes, so
> GitHub updates appear automatically without redeploying. If `api.github.com` is unavailable,
> the site renders the checked-in snapshot rather than failing.

---

## Performance, accessibility & security notes

- Fonts are bundled locally via `@fontsource` — no render-blocking requests to Google Fonts.
- Icon imports are tree-shaken; brand marks are local inline SVGs.
- Images use `next/image`; decorative SVGs are `aria-hidden`.
- All motion (reveal transitions, hero signal field, pulsing status) is disabled under
  `prefers-reduced-motion: reduce`.
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) are set in
  `next.config.ts`. No secrets are exposed to the client bundle.
