"use client";

import { useState } from "react";
import { Compass, MapPin, Navigation } from "lucide-react";
import { corridorOverview } from "@/content/copy";
import { site } from "@/content/site";
import { RouteLine } from "@/components/home/route-line";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const VIEWBOX = "0 0 959 593";
const LODI = { x: 63, y: 251.5 };

/** Primary decorative route line tested by check:motion (#route-line). */
const ROUTE_MAIN = `M ${LODI.x} ${LODI.y}
  C 150 300, 220 330, 310 318
  C 400 306, 455 250, 545 262
  C 640 274, 700 330, 788 308
  C 830 297, 862 276, 893 252`;

const CORRIDOR_PATHS: Record<string, string> = {
  "ca-regional": `M ${LODI.x} ${LODI.y} C 68 282, 82 315, 114 366`,
  interstate: `M ${LODI.x} ${LODI.y} C 120 198, 210 148, 320 175`,
  setup: `M ${LODI.x} ${LODI.y} C 185 335, 360 398, 560 402 C 690 404, 795 368, 864 334`,
};

/**
 * 3D-tilted US Interstate Freight Corridor Stage.
 *
 * Presents the public-domain US map on a perspective-tilted 3D telemetry deck,
 * anchoring Lodi, California as the registered origin while housing `#route-line`
 * for GSAP stroke-draw choreography.
 */
export function Corridor3DStage() {
  const [selectedId, setSelectedId] = useState<string>(corridorOverview.corridors[0].id);
  const activeCorridor =
    corridorOverview.corridors.find((c) => c.id === selectedId) ?? corridorOverview.corridors[0];

  return (
    <section
      aria-labelledby="corridor-heading"
      className="relative overflow-hidden border-b border-white/10 bg-paper-2 text-ink telemetry-grid"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="corridor-heading"
              label={corridorOverview.eyebrow}
              title={corridorOverview.title}
              lede={corridorOverview.lede}
            />

            <div className="mt-8 space-y-2.5" role="tablist" aria-label="Service area overview">
              {corridorOverview.corridors.map((corridor) => {
                const isSelected = corridor.id === selectedId;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(corridor.id)}
                    className={cn(
                      "flex min-h-[54px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-200",
                      isSelected
                        ? "border-accent-hi/60 bg-accent/15 text-ink"
                        : "border-white/10 bg-paper/70 text-muted hover:border-white/25 hover:text-ink",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="record block text-xs text-amber">{corridor.code}</span>
                      <span className="mt-0.5 block font-display text-sm font-semibold text-ink">
                        {corridor.name}
                      </span>
                    </span>
                    <Navigation
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isSelected ? "text-accent-hi" : "text-muted",
                      )}
                      aria-hidden
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-paper/80 p-5">
              <p className="label text-amber">{activeCorridor.focus}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{activeCorridor.summary}</p>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-muted">
                {corridorOverview.disclaimer}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="perspective-stage">
              <div className="corridor-3d-plane glass p-5 md:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-accent-hi" aria-hidden />
                    <span className="record text-xs text-ink">
                      {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
                    </span>
                  </div>
                  <span className="chip">
                    <Compass className="h-3.5 w-3.5 text-amber" aria-hidden />
                    <span className="record">INTERSTATE AUTHORITY</span>
                  </span>
                </div>

                <div className="relative mx-auto w-full" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/map/us-map-light.svg"
                    alt=""
                    width={959}
                    height={593}
                    className="block h-auto w-full opacity-75"
                    loading="eager"
                    decoding="async"
                  />

                  <svg
                    viewBox={VIEWBOX}
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Secondary faint corridor arcs */}
                    {Object.entries(CORRIDOR_PATHS).map(([id, d]) => (
                      <path
                        key={id}
                        d={d}
                        stroke={id === selectedId ? "var(--color-accent-2)" : "rgba(255,255,255,0.22)"}
                        strokeWidth={id === selectedId ? "4" : "1.8"}
                        strokeDasharray={id === selectedId ? "none" : "6 6"}
                        strokeLinecap="round"
                      />
                    ))}

                    {/* Signature GSAP-drawn route line */}
                    <RouteLine d={ROUTE_MAIN} />

                    {/* Lodi CA origin beacon */}
                    <circle cx={LODI.x} cy={LODI.y} r="22" fill="var(--color-accent-hi)" opacity="0.16" />
                    <circle cx={LODI.x} cy={LODI.y} r="10" fill="var(--color-accent-2)" opacity="0.32" />
                    <circle cx={LODI.x} cy={LODI.y} r="5.5" fill="var(--color-accent-hi)" />
                    <text
                      x={LODI.x + 16}
                      y={LODI.y - 12}
                      className="record"
                      fontSize="17"
                      letterSpacing="2"
                      fill="var(--color-accent-2)"
                    >
                      LODI, CA
                    </text>
                  </svg>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-muted">
                  <span className="record">INTERSTATE AUTHORITY · MC-{site.mc}</span>
                  <span>Illustration only · Lane availability confirmed per load</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
