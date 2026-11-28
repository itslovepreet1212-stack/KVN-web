/**
 * Motion tokens — the single source of truth for animation timing.
 * CSS mirrors these in app/globals.css; JS imports from here.
 */
export const EASE = {
  /** Decelerating curve. Default for reveals and hovers. */
  outQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
  /** Stronger deceleration for large moves (timeline, route line). */
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export const DURATION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.4,
  slowest: 0.7,
} as const;

/** Same tokens in GSAP's own easing names. */
export const GSAP_EASE = {
  outQuart: "power4.out",
  outExpo: "expo.out",
} as const;
