/**
 * US outline with the signature route line.
 *
 * - public/map/us-map-dark.svg is the public-domain Wikimedia blank US
 *   map, restyled for the dark theme (source: assets/brand/…).
 * - The route line and the Lodi dot are overlay geometry in the same
 *   959×593 viewBox, so they align exactly with the <img> beneath.
 * - Lodi's pixel position was computed by scripts/find-lodi.mjs and
 *   verified to fall inside the California polygon.
 *
 * The route line is decorative — it claims no specific lanes.
 */
const VIEWBOX = "0 0 959 593";

/** Lodi, CA (38.134°N, 121.274°W) on this map. */
const LODI = { x: 63, y: 251.5 };

/** Decorative west-to-east route. Animated (drawn on load) in milestone (d). */
const ROUTE_D = `M ${LODI.x} ${LODI.y}
  C 150 300, 220 330, 310 318
  C 400 306, 455 250, 545 262
  C 640 274, 700 330, 788 308
  C 830 297, 862 276, 893 252`;

export function UsMap() {
  return (
    <div className="relative mx-auto w-full max-w-[720px]" aria-hidden="true">
      {/* SVG map: plain <img> is correct here — next/image does not
          optimize vector files, and width/height are set for CLS. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/map/us-map-dark.svg"
        alt=""
        width={959}
        height={593}
        className="block h-auto w-full"
        loading="eager"
        decoding="async"
      />

      <svg
        viewBox={VIEWBOX}
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Route line — id kept for the scroll/load animation in milestone (d) */}
        <path
          id="route-line"
          d={ROUTE_D}
          stroke="var(--color-signal)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 0"
        />

        {/* Lodi marker */}
        <circle cx={LODI.x} cy={LODI.y} r="14" fill="var(--color-amber)" opacity="0.16" />
        <circle cx={LODI.x} cy={LODI.y} r="5.5" fill="var(--color-amber)" />
        <text
          x={LODI.x + 14}
          y={LODI.y - 12}
          className="font-mono"
          fontSize="17"
          letterSpacing="2.5"
          fill="var(--color-amber)"
        >
          LODI, CA
        </text>
      </svg>
    </div>
  );
}
