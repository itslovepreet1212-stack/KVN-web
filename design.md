# Design — KVN Transport Inc

A locked design system for KVN Transport Inc., an authorized US for-hire
motor carrier based in Lodi, California (USDOT 3530636 · MC-1175265).

## Visual World — Carbon Freight Command

Dark obsidian carbon and machined graphite surfaces paired with warm concrete
bone "day wells", precision chrome hairlines, KVN Signal Crimson (`#C8221B` /
`#EF473A`), and Highway Amber (`#F0AD3C`) telemetry highlights. Built to feel
like a modern American freight dispatch desk and architectural editorial
publication — crisp, verifiable, and grounded in KVN's chrome-and-red emblem.

## Genre

modern-minimal + engineered logistics command — record-led, tactile depth,
interactive 3D perspective telemetry, and purposeful scroll choreography.

## Palette

```text
--color-paper        oklch(11.5% 0.008 255)   /* obsidian asphalt */
--color-paper-2      oklch(15.5% 0.010 255)   /* machined graphite */
--color-paper-3      oklch(20%   0.012 255)   /* elevated slate */
--color-ink          oklch(97%   0.004 85)    /* crisp bone white */
--color-ink-2        oklch(86%   0.008 255)   /* machined silver */
--color-muted        oklch(71%   0.012 255)   /* telemetry steel */
--color-rule         oklch(27%   0.012 255)   /* dark hairline */
--color-accent       oklch(53%   0.215 26)    /* KVN signal crimson (primary CTA) */
--color-accent-hi    oklch(63%   0.21  26)    /* bright signal red (highlights & active lines) */
--color-accent-ink   oklch(99%   0.002 85)    /* pure white on signal red */
--color-accent-2     oklch(80%   0.145 75)    /* highway amber (telemetry & focus accents) */
--color-accent-deep  oklch(47%   0.20  26)    /* deep crimson on light wells */
--color-focus        oklch(80%   0.145 75)    /* high-visibility amber focus ring */
--color-well         oklch(96.2% 0.004 85)    /* warm concrete bone well */
--color-well-2       oklch(92.5% 0.006 85)
--color-well-ink     oklch(15%   0.012 255)
--color-well-muted   oklch(42%   0.014 255)
--color-well-rule    oklch(85%   0.008 85)
--color-card         oklch(99.5% 0.002 85)
--glass              oklch(16%   0.012 255 / 0.72)
```

Contrast verified:
- ink / paper: > 16:1
- muted / paper: > 7.5:1
- accent-ink / accent: > 5.6:1 (WCAG AA pass)
- well-ink / well: > 15:1
- well-muted / well: > 7.2:1
- accent-deep / well: > 6.2:1

## Stage Backdrop

Full-bleed `.stage` sections use the 21st.dev **Oceanic Shimmer** / Layered Tide
background: horizontally elongated elliptical `radial-gradient` waves stacked by
each colour's `pos` — Foam `#EAF7FB` at 0%, Sky blue `#7FC6E6` at 33%, Cobalt
`#2E7CC0` at 67%, Navy `#123A6B` at 100% — over a `#123A6B` base with a subtle
SVG fractal-noise overlay. The reusable class is `.oceanic-shimmer`; stages apply
it through `.stage__ground--oceanic`. The existing dark `.stage__scrim` keeps
bone-white headline copy at AA contrast over the lighter foam band.

## Typography

- Display: **Archivo**, weights 500/600/700, roman, tight tracking `-0.028em`.
- Body: **Inter**, weights 400/500/600.
- Mono: **JetBrains Mono**, weights 400/500 — USDOT, MC, dates, telemetry, and coordinates.
- No italic display headings, no gradient text on headings.

## Content Scope

Keep only content commonly found on US for-hire carrier sites: freight
services, FMCSA verification, operating authority and insurance records,
safety and driver qualification, equipment and lane availability, broker
setup, driver contact, quote/contact, privacy, and terms.

Do not publish religious or cultural motto copy, invented lanes, states,
highways, or coordinates, internal-department or "desk" claims, absolute
response or performance promises, superlatives, or visible draft/prototype
notices. Unconfirmed facts stay hidden in `content/site.ts`. Verified MCS-150
figures appear only as public filing counts.

## 3D & Motion

- **HeroFreight3D**: Hardware-accelerated interactive 3D perspective canvas
  rendering a Class-8 tractor + 53' trailer on an illuminated interstate grid
  with pointer tilt and scroll camera response.
- **Corridor3DStage**: 3D-tilted US outline from Lodi, CA with animated SVG
  `#route-line` and interactive service-area views; illustration only, not a
  map of committed lanes.
- **Scroll Choreography**: Lenis smooth wheel (desktop ≥1024px) synced with
  GSAP ScrollTrigger — route-line draw, telemetry count-ups, pinned 6-stage
  dispatch timeline, and scroll progress bar.
- **Reduced Motion**: `prefers-reduced-motion: reduce` disables Lenis, 3D tilt,
  and scroll pinning, rendering static high-contrast states immediately.
