# KVN Transport Inc. — website

A presence site for a US motor carrier. The job of the site is simple: a broker,
shipper or driver who searches for KVN Transport Inc. can verify the company,
understand what it does, and get in touch in under a minute.

Everything on the site is either a **verified public record** or a
**confirmed owner-supplied fact**. Nothing is invented: no fake statistics,
testimonials, awards, safety ratings, team members, stock photos or office
locations. The registered Lodi, CA address is the only location on the site.

Built with Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4,
GSAP + ScrollTrigger, Lenis, and a contact form delivered by Resend.

---

## Run it locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local   # then edit the values you need
npm run dev
```

Open <http://localhost:3000>. For production behaviour, use
`npm run build && npm run start`.

---

## How this works

A guided tour for someone learning web development.

### Folder structure

| Path | What lives there |
| --- | --- |
| `app/` | Routes. A folder + `page.tsx` becomes a URL. `layout.tsx` wraps every page. |
| `app/contact/actions.ts` | The form's server action — validation and email sending happen on the server. |
| `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` | Special Next.js files that generate real files at build time. |
| `components/` | Small reusable UI pieces (`layout/`, `home/`, `shared/`, `forms/`, `motion/`, `analytics/`). |
| `content/site.ts` | The single source of truth for every business fact. |
| `lib/` | Helpers: SEO config, motion tokens, GSAP loading, contact schema, FMCSA links, `cn()`. |
| `public/` | Static assets: the supplied logo and the hand-drawn SVG route map. No stock photography. |
| `scripts/` | Automated checks for layout, motion, forms, SEO, accessibility and Lighthouse. |
| `.env.example` | Documented list of every environment variable. Copy it to `.env.local`; never commit the copy. |

### Routing

Next.js App Router maps folders to URLs, so `app/services/page.tsx` is
`/services` and `app/how-we-work/page.tsx` is `/how-we-work`. `app/page.tsx` is
the home page `/`. Navigation uses `<Link>` from `next/link`, which prefetches
pages instead of doing a full reload. `app/not-found.tsx` is the branded 404.
Each page exports its own `metadata` object with a title, description and
canonical URL; `app/layout.tsx` supplies shared metadata, JSON-LD and analytics.

### The content file and the `confirmed` flag

`content/site.ts` is the only place business facts are stored. Verified facts
(the legal name, USDOT, MC, address, phone, email and authority) are plain
values. Anything the owner still has to approve is wrapped in `fact()`:

```ts
export const fleet = {
  trailers: fact<number>(12, false, "MOTUS shows 12 — owner to confirm"),
};
```

`confirmed(item)` returns the value **only** when `confirmed: true` and the
value is not `null`. Components use it to decide whether a section renders at
all. That means a hidden fact cannot leak into a page by accident.

The `prebuild` step runs `scripts/check-placeholders.ts`, so every
`npm run build` prints a warning listing all facts that are still hidden and
where they came from. `/equipment-and-lanes` is built but deliberately left out
of the navigation and sitemap until owner data exists.

**Do not fill in `fleet.annualMiles` with the registry figure (13,200,000).**
It is almost certainly a clerical error; leave it hidden until the owner gives
a correct, verified number.

### The contact form

`components/forms/contact-form.tsx` renders the form. Submitting it calls the
`submitContact` server action in `app/contact/actions.ts`:

1. A hidden "company" field traps bots (honeypot) — bots get a quiet success.
2. Zod validates name, email, phone, topic and message on the server. Validation
   errors are returned to the fields without wiping what the user typed.
3. If Cloudflare Turnstile keys are configured, the token is verified with
   Cloudflare. With no keys, the checkbox is not shown.
4. With `RESEND_API_KEY` and `RESEND_FROM_EMAIL` set, Resend sends the message
   with the visitor's email as reply-to.
5. Without those keys, the form says honestly that nothing was sent and offers
   a prefilled `mailto:` link. It never claims a message was delivered.

### Motion

`lib/motion.ts` holds the easing and duration tokens. The browser-only
`components/motion/motion-runtime.tsx` loads GSAP, ScrollTrigger and Lenis,
syncs Lenis to ScrollTrigger, and drives the route line, reveals, count-ups and
the pinned load timeline. When the visitor prefers reduced motion, Lenis and
scroll pinning are disabled and real content is shown immediately — nothing is
hidden behind an animation. `npm run check:motion` verifies both modes.

### Styling and SEO

Colours, type scale and spacing live as CSS custom properties in
`app/globals.css` and are exposed to Tailwind as utilities (for example
`bg-paper`, `text-signal-ink`, `text-h2`). Fonts load through `next/font` and
images through `next/image`. `lib/seo.ts` holds the canonical base URL, the
public route list and verified-only JSON-LD, all driven by `SITE_URL`.

### Concepts worth studying

React Server Components vs. client components · App Router file conventions ·
Server Actions and form state · Zod validation · metadata and canonical URLs ·
CSS custom properties and fluid `clamp()` type · `prefers-reduced-motion` ·
GSAP ScrollTrigger and smooth scrolling · Content Security Policy ·
axe-core and Lighthouse audits · environment variables and secrets.

---

## Automated checks

Start a production server first (`npm run build && npm run start`), then:

| Command | What it checks |
| --- | --- |
| `npm run lint` | ESLint across the codebase |
| `npm run build` | Types, static generation, and the hidden-placeholder report |
| `npm run check:layout` | 12 routes × 6 widths: overflow, console errors, 44px touch targets |
| `npm run check:motion` | Route line, count-ups, Lenis and pinning in normal and reduced motion |
| `npm run check:form` | Validation, honeypot, mailto fallback and security headers |
| `npm run check:seo` | Canonicals, metadata, sitemap, robots, OG image, JSON-LD, banned wording |
| `npm run check:a11y` | axe-core on every public route at desktop and mobile widths |
| `npm run check:lighthouse` | Mobile Lighthouse: 95+ in performance, a11y, best practices and SEO |

---

## What the owner must fill in

### 1. Facts in `content/site.ts` (currently hidden)

Set `confirmed: true` only after checking each value:

- `fleet.trailers` — public profiles suggest 12 trailers; confirm the count.
- `fleet.equipment` — equipment type (profiles suggest dry van; make/model unknown).
- `operations.lanes` — lanes the company actually runs.
- `operations.statesServed` — states served.
- `operations.businessHours` — office hours, if any are published.
- `operations.dispatchSupport` — only approve a "24/7" claim if it is true.
- `operations.operatingSince` — owner-provided 2020; confirm before use.
- `operations.insuranceLimits` — limits to advertise beyond FMCSA's public filing.
- `documents.w9` and `documents.coi` — file paths under `public/` once the
  files exist. Until then the broker page offers a request action instead.

Leave hidden: `fleet.annualMiles`, insurance policy numbers, EIN, and any
owner/officer names or personal contact details.

If `/equipment-and-lanes` should go live, confirm the data above, then add the
route to `components/layout/nav-items.ts`, `lib/seo.ts` (`publicRoutes`) and the
route lists in the check scripts.

### 2. Files to replace

- `public/brand/kvn-logo-sm.png` — the supplied logo. If a new logo is provided,
  replace this file and regenerate the small header PNG (`kvn-logo-header.png`).
  The favicon/app icons are generated in `app/`.
- `public/map/us-map-dark.svg` — custom illustration, not a photo. No stock
  photos should be added without explicit approval.
- `app/privacy/page.tsx` and `app/terms/page.tsx` are drafts marked **owner and
  legal review needed**. Replace the wording with reviewed legal copy.

### 3. Environment variables (`.env.local` locally, Vercel in production)

| Variable | What to do |
| --- | --- |
| `SITE_URL` | Production URL, e.g. `https://www.example.com`. Used for canonical URLs, sitemap, robots and OG images. |
| `RESEND_API_KEY` | Resend API key. Leave empty for the mailto fallback. |
| `CONTACT_TO_EMAIL` | Inbox for enquiries; defaults to the email in `content/site.ts`. |
| `RESEND_FROM_EMAIL` | A sender address verified in Resend. |
| `TURNSTILE_SECRET_KEY` + `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Set both to enable Turnstile, or neither to disable it. Set them **before** the build so the CSP allows Cloudflare. |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | `true` enables privacy-friendly Vercel Analytics and shows the footer notice; default `false`. |

### 4. Content rules to keep

No ownership or heritage wording (for example "family-owned", "founded by",
"owner-operated"), no unverifiable superlatives, no safety rating or
"zero incidents" claims, no staff-location claims, and no extra addresses.
Describe teams by what they do and link to the public FMCSA records.

---

## Deploy on Vercel

1. Commit and push the project to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import that repository. The
   framework is detected as Next.js; the default build command runs
   `npm run build` (including the placeholder report).
3. Under **Environment Variables**, add the variables from the table above.
   Use the final `https://` domain for `SITE_URL` and add the same values to
   Production, Preview and Development as needed.
4. Deploy. Check `/sitemap.xml`, `/robots.txt`, an Open Graph preview and the
   contact form on the live URL. With Resend keys set, submit a real test
   enquiry and confirm it arrives with a working reply-to.
5. If you add a custom domain, add it in Vercel, update `SITE_URL` to that
   domain, and redeploy so canonical URLs and the sitemap match.
6. Enable Vercel Analytics in the Vercel dashboard only if
   `NEXT_PUBLIC_ANALYTICS_ENABLED=true` is set; the footer notice appears
   automatically with the flag.
