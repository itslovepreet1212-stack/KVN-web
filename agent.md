ROLE
You are a senior product designer and senior front-end engineer working together. Build a production-grade, award-quality marketing website for KVN Transport Inc., a US-registered trucking and dispatch company. Think like a designer first (hierarchy, rhythm, restraint, motion with purpose), then like an engineer (performance, accessibility, security, clean code). Avoid anything that looks like a generic template or AI-generated site.

ABOUT THE COMPANY
- ABOUT THE COMPANY (replace)
- KVN Transport Inc. is a US motor carrier headquartered in Lodi, California.
  USDOT 3530636, MC-1175265, authorized for-hire property carrier,
  interstate, general freight. Public record: 12 power units, 12 drivers
  (confirm current numbers with the owner before showing).
- It runs its own fleet with an in-house dispatch, track & trace,
  safety & compliance and road service team.
- Audiences: (1) freight brokers and shippers who must verify and book
  the carrier, (2) professional drivers, (3) graduates applying to
  operations roles, (4) anyone searching the company name.
- Goal: a visitor can verify the company is real, understand what it
  hauls, and contact or onboard with it in under a minute.

HARD CONTENT RULES (add to existing)
- Use only the registry-backed facts in /content/site.ts. Legal name,
  address, phone, USDOT and MC numbers must match the FMCSA record
  exactly. Any figure from the MCS-150 (miles, power units, drivers)
  must be marked "confirm" until the owner approves it.
- Do NOT claim a safety rating, "excellent safety record", awards,
  certifications or insurance amounts unless provided in the content file.
  Describe the safety program factually (what the team does).
- Add a "Verify us" block: USDOT and MC numbers with links to the FMCSA
  SAFER record, and a note that insurance and authority can be checked there.
- Careers page: state clearly that the listed roles are based in
  Amritsar, India. Do not state or imply that dispatch staff are in the US.

PAGES (replace site map)
/ , /services (freight services), /equipment-and-lanes, /safety-compliance,
/broker-onboarding (documents, W-9, COI, authority, how to book),
/drive-with-us (drivers), /about, /careers, /contact, /privacy, /terms.
- Goal: make a first-time visitor trust the company within 10 seconds, understand what it does, and contact it. Someone searching the company name should find a credible, complete website.

HARD CONTENT RULES (very important)
- Do NOT invent facts. No fake statistics, fleet sizes, years in business, client names, testimonials, certifications, awards, addresses, team members or photos.
- Put every business fact in ONE file, /content/site.ts, with clear [PLACEHOLDER] values: legal name, MC number, USDOT number, address, phone, email, hours, social links, stats, service-area states. The owner will fill these in. Any section that depends on a placeholder must hide itself gracefully when the value is empty.
- Do not mention where staff are located and do not state or imply an office location unless /content/site.ts provides one.
- Write real, specific, plain-English copy for services and process (no filler like "synergy" or "best in class"). Tone: confident, calm, direct.

SITE MAP
/ (Home), /services, /how-we-work, /about, /careers, /contact, /privacy, /terms, plus a custom 404.

HOME PAGE SECTIONS (in order)
1. Hero: full-viewport, strong headline about keeping trucks moving and loaded, one primary CTA ("Get a dispatch quote") and one secondary ("How we work"). A scroll cue. Background: an animated SVG route line that draws itself across a simplified US outline as you scroll (no stock photos of fake trucks).
2. Trust bar: MC / USDOT numbers (from content file, only if provided), "Registered US company", and logo area for load boards or partners ONLY if provided.
3. What we do: 4 services as large editorial cards: Dispatching, Track & Trace, Safety & Compliance, Road Service. Each with a short description and 3 concrete tasks.
4. "A load, start to finish": a pinned, scroll-driven timeline: find load → negotiate and book → rate confirmation → pickup → in transit updates → delivery → paperwork → invoice. This is the signature animation.
5. Numbers: count-up stats section that renders ONLY for stats provided in the content file.
6. Who we work with: owner-operators, small fleets, brokers. Short, specific value points for each.
7. Values: use the logo's philosophy (Kirat Karo, Vand Chhako, Naam Japo) in a respectful, restrained way. Explain it in one sentence each.
8. Careers teaser: link to /careers with the four open roles (Track & Trace, Dispatcher, Safety & Compliance, Road Service).
9. Final CTA band, then footer with contact details, navigation, legal links and a copyright line.

OTHER PAGES
- Services: one section per service, with what it includes, who it is for, and how it works day to day, plus an FAQ accordion.
- How we work: the full process, communication cadence, and what we need from the carrier (documents, authority, insurance).
- About: story, values and approach, using placeholders for founders and team. No invented bios.
- Careers: the four roles with plain-English descriptions, requirements (graduation, good communication, fresher or experienced, multiple openings, day/night shifts), what the work involves, and an application form (see below).
- Contact: form plus details from the content file.

DESIGN SYSTEM
- Mood: modern logistics control room meets editorial magazine. Dark, confident, precise. Not a "blue corporate" template.
- Palette (use CSS variables, define a full scale): Ink #0B0C0F (primary dark), Graphite #16181D (surfaces), Signal Red #D7261E (brand accent, from the logo, used sparingly for emphasis and CTAs), Highway Amber #F2B33D (tiny highlights such as road-line details and focus accents), Paper #F4F1EA (warm light sections), Steel #8A8F98 (secondary text). Alternate dark and light sections for rhythm. Verify all text meets WCAG AA contrast.
- Typography: Archivo (variable, use the wide/condensed width axis for large display headings), Inter for body, JetBrains Mono for small data labels like load IDs and numbers. Use a modular type scale with fluid clamp() sizes. Display headings should be big and tight.
- Layout: 12-column grid, generous whitespace, consistent 8px spacing scale, max content width about 1280px. Mobile-first. Design the mobile layout deliberately, not as a shrunk desktop.
- Details that feel designed: thin rules, dashed "lane marker" dividers, subtle grain texture, mono labels, numbered sections, and consistent corner radii. Icons: one consistent line set (e.g. Lucide).
- Logo: if /public/brand/ contains the logo files, use them. Otherwise create a clean SVG wordmark: italic heavy "KVN" with a road-stripe swoosh, "TRANSPORT INC." below in tracked caps, and the tagline in small caps. Provide light and dark variants, a monochrome version and a favicon/app icon.

MOTION
- Libraries: GSAP + ScrollTrigger, Lenis for smooth scroll (synced with ScrollTrigger), and Motion for small UI transitions.
- Use motion for meaning: text reveals by line, parallax on the route line, the pinned timeline, count-up numbers, hover states and page transitions. Easing and durations must be consistent (define them as tokens). No animation on every element.
- Respect prefers-reduced-motion by disabling Lenis and replacing scroll animations with simple fades. Never block content behind an animation.
- Disable heavy effects on low-power mobile devices.

TECH STACK
- Next.js (latest stable, App Router), TypeScript in strict mode, Tailwind CSS, shadcn/ui for accessible primitives.
- Forms (contact and careers): server actions, Zod validation, Resend for email delivery, honeypot field, rate limiting, and Cloudflare Turnstile support behind an env flag. Careers CV upload: PDF/DOCX only, size-limited, validated server-side, stored privately. If storage is not configured, accept the form without a file and show a clear note.
- No database is required for this version.
- Security: security headers and a sensible Content-Security-Policy, all secrets in environment variables with a documented .env.example, no secrets in the repo, and sanitised user input.
- SEO: per-page metadata, Open Graph and Twitter cards (generated OG image), sitemap.xml, robots.txt, canonical URLs, and JSON-LD for Organization and LocalBusiness-style data (only with real values).
- Performance: next/font, next/image, lazy-loaded animation code, target Lighthouse 95+ on mobile for performance, accessibility, best practices and SEO, and a low layout shift.
- Accessibility: semantic HTML, keyboard navigation, visible focus states, skip link, proper labels and ARIA only where needed, and an alt text for every meaningful image.
- Analytics: add a privacy-friendly option behind an env flag. Include a short cookie/privacy notice only if tracking is enabled.

QUALITY BAR
- Must look excellent at 360px, 390px, 768px, 1024px, 1440px and 1920px, in current Chrome, Safari, Firefox and Edge, and on iOS Safari. Test touch targets (minimum 44px).
- No lorem ipsum anywhere. No placeholder stock photos. Where imagery is needed, use SVG illustration, abstract shapes or clearly marked image slots.
- Clean, readable code: small components, no dead code, a /components, /lib, /content, /app structure, and consistent naming.

HOW TO WORK
1. First write a short plan: file structure, design tokens, component list and animation list. Wait for my approval.

2. Then build in milestones: (a) setup, tokens, layout, logo, (b) home page without animation, (c) remaining pages, (d) animation, (e) forms and security, (f) SEO, performance and accessibility audit, (g) README.
3. Commit after each milestone with a clear message.
4. I am a student learning web development. In the README, add a "How this works" section explaining the folder structure, how routing, the content file, the forms and the animation setup work, and which concepts to study. Add brief comments only where the logic is not obvious.
5. At the end, list what I must fill in or replace (placeholders, logo files, environment variables), and the deployment steps for Vercel.
6. i share the reference resources like which i want :https://lodisna.com/ and if other you find , if anything needed ask , if any prerequsites ask me, and you have to research onece by your own like what are the compitetors have in their website as i it for a us based client, so we have to make it very professional and user-friendly, and something unique ,not complex , modern and elegent , or that a usa based website should have in this modern time, i will provide the logo of the company , rest if or where need designs of something , give me the prompt for that i will made it by the gemini and provide you , you have to make sure to collect all the things like plane before and tell me , and i will provide you have you will start making site , like make plane , tell me the requirement , i provide and then start , and all requirement tell me in one go , any images and mcp , skill    

new prompt with update : ROLE
You are a senior product designer and senior front-end engineer working as one person. Build a production-grade website for KVN Transport Inc., a US motor carrier. Think like a designer first (hierarchy, rhythm, restraint, purposeful motion), then like an engineer (performance, accessibility, security, clean code). It must not look like a generic template or an AI-generated site.

PURPOSE
Give the company a credible online presence. A freight broker, shipper or driver who searches "KVN Transport Inc" should find a complete, professional site that proves the company is real, shows what it does, and makes it easy to contact or onboard. This is a presence site, not a web app.

VERIFIED FACTS (use exactly; keep them in ONE file, /content/site.ts)
- Legal name: KVN TRANSPORT INC
- USDOT 3530636 · MC-1175265
- Address: 2315 Leonardo Way, Lodi, CA 95242, US
- Phone: (209) 328-0212 · Email: kvntrans13@gmail.com (keep it in one config value so it can be swapped for a domain email later)
- Authority: for-hire motor carrier, property (except household goods), interstate, general freight
- FMCSA registration (MCS-150, filed 2026-02-18): 12 power units, 12 drivers
- Logo tagline: "Kirat Karo · Vand Chhako · Naam Japo"

NEEDS OWNER CONFIRMATION (render only if confirmed:true is set in the content file; otherwise hide the element and keep the placeholder)
- Trailer count (12) and equipment type (public profiles suggest dry van; make and model unknown)
- Annual miles: DO NOT show. The registry figure (13,200,000) is probably a clerical error. Leave the stat out until the owner supplies a correct number.
- Lanes and states served
- Business hours and any "24/7 dispatch support" claim
- Operating since 2020 (owner-provided)
- Insurance limits to advertise beyond what FMCSA shows
- Documents: W-9 and certificate of insurance (COI) for brokers

NEVER PUBLISH
- Insurance policy numbers, EIN, owner or officer names or personal contact details, or any data not marked publishable in the content file.
- Invented facts of any kind: statistics, client names, testimonials, awards, certifications, insurance amounts, team bios or photos, lanes, equipment, extra addresses.
- Any safety rating, "excellent safety record", "zero incidents" or similar safety claims. Describe the safety program factually and link to the public FMCSA SAFER record.
- Any statement about where dispatch, back-office or support staff are located. The only location on the site is the registered Lodi, CA address. Describe teams by what they do, never by where they sit.
- No careers section for office roles. Driver contact only, as below.

WORDING RULES
- Professional, factual, neutral corporate tone. State what the company does and show verifiable facts, and let the facts carry the trust.
- Do NOT use any ownership or heritage descriptors, such as "family-owned", "locally owned", "owner-operated", "independent", "small business", "founded by", or similar. Do not describe who owns or runs the company anywhere on the site, including the About page, meta descriptions and JSON-LD.
- Do NOT use unverifiable superlatives or marketing filler: "best", "leading", "top", "premier", "trusted", "world-class", "unmatched", "reliable partner", "industry-leading", "second to none", "committed to excellence".
- Describe the company by its registered facts: a US motor carrier, for-hire, interstate, general freight, USDOT and MC numbers, address in Lodi, California.
- The About page covers what the company does, how it operates, and the meaning of the three principles in the tagline (one sentence each). It has no founding story and names no individuals.
- Write short, precise sentences. Prefer concrete nouns and verbs ("books loads", "tracks shipments", "keeps driver files current") over adjectives.

AUDIENCES
1) Freight brokers and shippers who must verify and onboard a carrier. 2) Professional drivers. 3) Anyone searching the company name.

SITE MAP
/ , /services, /how-we-work, /safety-compliance, /broker-onboarding, /drive-with-us, /about, /contact, /privacy, /terms, custom 404.
Hidden until the owner supplies the data: /equipment-and-lanes. Auto-hide any page or section whose required values are missing.

HOME PAGE (in order)
1. Hero: full viewport, a clear headline about freight that arrives, primary CTA "Work with us", secondary CTA "How we work", a scroll cue, and an SVG route line that draws itself on load. No stock photos of trucks.
2. "Verify us" strip: USDOT, MC, authority type, a link to the FMCSA SAFER record for USDOT 3530636, and a link to the FMCSA Licensing & Insurance record for MC-1175265.
3. Services: Dispatch, Track & Trace, Safety & Compliance, Road Service. Short, specific descriptions with 3 concrete tasks each.
4. Numbers: count-up, only for confirmed values (power units and drivers at first).
5. "A load, start to finish": scroll-driven timeline (find and book, rate confirmation, pickup, in transit, delivery, paperwork and invoice). This is the signature animation.
6. Safety and compliance: how the team works, plus a link to the public record.
7. Contact CTA band, then a footer with address, phone, email, USDOT/MC and legal links.

OTHER PAGES
- Broker onboarding: what a broker receives (operating authority, insurance filing on record with FMCSA, W-9 and certificate of insurance on request, contact for rate confirmations) and how to book. Link to the public FMCSA records. Show a document download only when the file is provided; otherwise show "Request our onboarding packet" as a mailto/tel action.
- Drive with us: a short page about driving for KVN. Applicants contact by phone or email using tel: and mailto: links. NO application form and NO CV upload.
- Contact: a form (name, email, phone, message) that sends to the configured email, plus the address, phone and email from the content file. Show business hours only if confirmed.
- About: per WORDING RULES. Add a team section only if real people and photos are provided and the owner approves.

DESIGN SYSTEM
- Mood: modern logistics control room meets editorial magazine. Dark, precise, confident. Not a blue corporate template.
- Palette as CSS variables with full scales: Ink #0B0C0F, Graphite #16181D, Signal Red #D7261E (accent, sparingly), Highway Amber #F2B33D (tiny highlights and focus), Paper #F4F1EA (light sections), Steel #9AA0AA (secondary text). Alternate dark and light sections. All text must pass WCAG AA contrast.
- Type: Archivo for display (tight, large), Inter for body, JetBrains Mono for small data labels. Fluid clamp() type scale.
- Layout: 12-column grid, 8px spacing scale, max width about 1280px, mobile-first. Design the mobile layout on purpose, not as a shrunk desktop. Details: thin rules, dashed lane-marker dividers, numbered sections, one consistent line-icon set.
- Logo: the owner supplies logo files in /public/brand/. Use them as given. Until then, show a simple text wordmark clearly marked as temporary, and do not redesign the logo.
- If a prototype file kvn-site.html is attached, use it for visual style only. Ignore any Careers section, any mention of Amritsar, and any mileage stat in it. Improve on it.

MOTION
- GSAP + ScrollTrigger, Lenis smooth scroll synced with ScrollTrigger, and Motion for UI transitions. Use motion only where it carries meaning: line reveals, the route line, the pinned timeline, count-ups, hovers, page transitions. Define easing and duration tokens.
- Respect prefers-reduced-motion (turn off Lenis, use simple fades). Never hide content behind an animation. Reduce heavy effects on low-power mobile devices.

TECH
- Next.js (latest stable, App Router), TypeScript strict, Tailwind CSS, shadcn/ui. Check current versions and Node requirements before installing, and pin them.
- Contact form: server action, Zod validation, Resend email, honeypot field, rate limiting, optional Cloudflare Turnstile behind an env flag. No database in this version.
- The domain is not decided. Use a SITE_URL env variable for canonical URLs, sitemap and Open Graph, so changing the domain is a one-line edit.
- Security: security headers and a sensible Content-Security-Policy, secrets only in env vars with a documented .env.example, no secrets in the repo, sanitised input.
- SEO: per-page metadata, Open Graph and Twitter cards, sitemap.xml, robots.txt, canonical URLs, JSON-LD Organization data using only verified values and none of the banned wording.
- Performance and accessibility: next/font, next/image, lazy-loaded animation code, target Lighthouse 95+ on mobile in all four categories, semantic HTML, skip link, visible focus, 44px touch targets, labelled form fields.
- Privacy-friendly analytics behind an env flag; show a notice only if tracking is enabled. Draft privacy and terms pages marked "draft, owner and legal review needed".

QUALITY BAR
- Excellent at 360, 390, 768, 1024, 1440 and 1920px, in current Chrome, Safari, Firefox, Edge and iOS Safari.
- No lorem ipsum, no stock photos. Use SVG, abstract shapes or clearly labelled image slots for real photos to be added later.
- Clean code: small components, /app, /components, /lib, /content structure, consistent naming, no dead code. The build must print a warning listing every unfilled or unconfirmed placeholder.
- Before finishing, search all copy, metadata and JSON-LD for banned wording and for any location claim about staff, and fix every hit.

HOW TO WORK
1. First write a short plan (file structure, tokens, components, animations, the placeholders you still need). Wait for my approval.
2. Build in milestones: (a) setup, tokens, layout, logo slot; (b) home page without animation; (c) remaining pages; (d) animation; (e) contact form and security; (f) SEO, performance and accessibility audit; (g) README. Commit after each milestone with a clear message.
3. I am a student learning web development. In the README, add "How this works": folder structure, routing, the content file and confirmed-flag system, the form, the animation setup, and the concepts to study. Comment code only where the logic is not obvious.
4. At the end, list every placeholder to fill in, every file to replace, the environment variables, and the steps to deploy on Vercel. 