# Design — KVN Transport Inc

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page — extend or amend this file when the
system needs to grow.

This system replaced the earlier dark, red-accented design. It is a whole-site
redesign: routes, verified FMCSA facts, forms, analytics and accessibility
scripts are preserved; only the visual and interaction layer changes.

## Genre

modern-minimal — restrained, B2B, record-led. No gradients, no decorative
ornament, no invented metrics.

## Macrostructure family

- Marketing pages (home, services, how-we-work, equipment-and-lanes,
  safety-compliance, about, broker-onboarding, drive-with-us, contact):
  **Bento Grid** with asymmetric hairline tiles. Variation knobs per route:
  tile spans, which band carries the dark proof rail, and whether the page
  opens with a hero or a workbench form.
- Task pages (contact, broker-onboarding, drive-with-us): **Workbench** —
  form or direct-contact block on one side, verified record/proof rail on the
  other. No decoration inside the workbench.
- Content/legal pages (privacy, terms): **Long Document** — one narrow reading
  column, a small "still to confirm" rail, no enrichment.

Pages within a family share the family's shape; they vary only in component
archetypes.

## Theme

Catalog theme: **Coral**. Warm off-white paper, warm charcoal ink, one warm
coral accent. Neutral tints lean warm (hue 60–80); nothing is pure grey.

- `--color-paper`   oklch(97% 0.008 70)
- `--color-paper-2` oklch(94% 0.012 68)
- `--color-paper-3` oklch(90% 0.014 66)
- `--color-ink`     oklch(20% 0.020 60)
- `--color-ink-2`   oklch(32% 0.014 62)
- `--color-rule`    oklch(86% 0.012 70)
- `--color-muted`   oklch(48% 0.012 65)
- `--color-accent`  oklch(56% 0.170 30)
- `--color-accent-deep` oklch(48% 0.170 30)
- `--color-accent-ink`  oklch(99% 0.005 70)
- `--color-focus`   oklch(50% 0.180 30)

Contrast: ink/paper 16.6:1 · muted/paper 6.0:1 · accent-ink/accent 4.9:1 ·
accent-deep/paper 6.5:1. All body text clears WCAG AA.

Accent footprint: ≤ 5% of any viewport. The coral is the CTA fill and the
route line only — never a full-bleed band.

## Typography

- Display: Geist, weight 600, style normal, tracking -0.025em.
- Body: Geist, weight 400, style normal.
- Mono outlier: JetBrains Mono, weight 500 — **record numbers only** (USDOT,
  MC, phone, figures). Section eyebrows use Geist, not mono.
- All roman. No italic headings, no variable-width axis, no gradient text.
- Type scale anchor: `--text-display` = clamp(2.75rem, 5vw + 1rem, 5.25rem),
  line-height 1.0–1.05.

## Spacing

4-point named scale (`--space-3xs` … `--space-4xl`). Values are in
`tokens.css`. Pages use named tokens or the matching Tailwind spacing steps;
no arbitrary 17px-style gaps.

## Motion

- Easings: `--ease-out` = cubic-bezier(0.16, 1, 0.3, 1); `--ease-in`,
  `--ease-in-out` as named in `tokens.css`.
- Reveal pattern: **none** site-wide. No scroll-fade, no smooth-scroll entry.
  `Reveal` stays on disk but is not invoked by any route.
- One 180ms opacity/colour crossfade on interaction. Focus rings appear
  instantly (no fade-in).
- Verified motions kept because the project gates them: GSAP route-line draw,
  count-up to real MCS-150 values, desktop timeline pin, Lenis smooth wheel on
  desktop ≥1024px. Reduced motion disables all of them.
- Reduced-motion fallback: opacity-only, ≤ 150 ms.

## Microinteractions stance

- Silent success: the form shows its returned state inline, no celebratory
  toast.
- Errors are instructions: what failed, why, what to do next.
- No `transition-all`, no hover scale, no overshoot easing, no more than one
  simultaneous hover effect.
- Inputs keep a 1px border in every state; focus is `outline: 2px solid
  var(--color-focus)`, never a border-width change. Helper slot is reserved.

## CTA voice

- Primary: solid coral pill, Geist 500, near-white label — "Book a load",
  "Send message".
- Secondary: 1px outline pill, current-colour label — "Verify on FMCSA".
- Text links: 1px underline at a 4px offset, coral on light, cream on dark.
- Never "Submit", "OK", "Click here".

## Per-page allowances

- Marketing pages MAY use enrichment, but only Tier-A CSS / Tier-B SVG built
  from real data. The US map is a public-domain blank outline with a
  decorative, explicitly non-lane route line.
- Task pages MUST NOT use enrichment — function carries the page.
- Content/legal pages: typography only.

## What pages MUST share

- The wordmark / logotype (owner-supplied logo, dark surfaces only).
- The accent colour and its placement (≤ 5% per viewport).
- The display + body fonts (Geist), the mono outlier (JetBrains Mono) in
  record-number slots only.
- The CTA voice (pill shape, 48px floor, 180ms crossfade, same padding rhythm).
- Section heading rhythm: short Geist eyebrow above the heading, same column,
  then one supporting lede. Never eyebrow beside heading.
- Hairline rules (`--color-rule`) as the divider language. No drop shadows.

## What pages MAY differ on

- Macrostructure within the family (marketing can lean more bento or more
  document; task pages can put the form left or right).
- Which band carries the dark proof rail (verify strip, stats, footer).
- Tile spans and numbered row density.

## Exports

`tokens.css` is the portable source of truth. `app/globals.css` keeps the
Tailwind v4 `@theme` translation so existing utility class names continue to
work. `design.md` is the project-level rule; where it conflicts with a
per-build Hallmark reference, this file wins.

### Tailwind v4 `@theme`

```css
@theme {
  --color-paper: oklch(97% 0.008 70);
  --color-ink: oklch(20% 0.020 60);
  --color-accent: oklch(56% 0.170 30);
  --font-display: var(--font-geist), "Geist", system-ui, sans-serif;
  --font-body: var(--font-geist), "Geist", system-ui, sans-serif;
  --radius-card: 14px;
  --radius-pill: 999px;
}
```

### DTCG `tokens.json`

```json
{
  "color": {
    "paper":  { "$value": "oklch(97% 0.008 70)", "$type": "color" },
    "ink":    { "$value": "oklch(20% 0.020 60)", "$type": "color" },
    "accent": { "$value": "oklch(56% 0.170 30)", "$type": "color" }
  },
  "font": {
    "display": { "$value": "Geist", "$type": "fontFamily" },
    "body":    { "$value": "Geist", "$type": "fontFamily" }
  },
  "space": {
    "md": { "$value": "1rem", "$type": "dimension" }
  }
}
```

### shadcn/ui CSS variables

```css
:root {
  --background: 97% 0.008 70;
  --foreground: 20% 0.020 60;
  --primary:    56% 0.170 30;
  --primary-foreground: 99% 0.005 70;
  --muted:      86% 0.012 70;
  --muted-foreground: 48% 0.012 65;
  --border:     86% 0.012 70;
  --ring:       50% 0.180 30;
  --radius:     14px;
}
```
