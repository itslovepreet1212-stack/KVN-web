"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { loadStages } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Avoids a useLayoutEffect warning during server rendering. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * "A load, start to finish" — the signature section.
 *
 * On desktop (≥1024px, motion allowed) GSAP pins the heading column while
 * the six steps scroll past and brighten in sequence. On mobile — or with
 * reduced motion — this stays a plain stacked list, fully readable.
 *
 * This is a client component because the pin mutates this section's own
 * DOM. Keeping the effect inside the component that rendered that DOM is
 * what prevents a React hydration mismatch.
 */
export function LoadTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const sticky = section.querySelector<HTMLElement>("[data-timeline-sticky]");
        const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
        if (!sticky || steps.length === 0) return;

        // Pin the heading while the steps scroll past it.
        ScrollTrigger.create({
          trigger: section,
          start: "top top+=96", // below the sticky header
          endTrigger: steps[steps.length - 1],
          // Hold the heading until the final step passes the viewport middle.
          // "bottom bottom" ends too early at laptop heights.
          end: "bottom center",
          pin: sticky,
          pinSpacing: false,
        });

        // Each step brightens as it reaches the reading position.
        const reveals = steps.map((step) =>
          gsap.fromTo(
            step,
            { opacity: 0.32 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: step,
                start: "top 85%",
                end: "top 50%",
                scrub: true,
              },
            },
          ),
        );

        return () => {
          for (const tween of reveals) {
            tween.scrollTrigger?.kill();
            tween.kill();
          }
          gsap.set(steps, { clearProps: "opacity" });
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      data-timeline-section=""
      className="bg-ink"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* This column pins on desktop. */}
          <div data-timeline-sticky="" className="self-start lg:col-span-4">
            <SectionHeading
              id="timeline-heading"
              label="03 — A load, start to finish"
              title="Six steps, one desk."
              lede="The same team books the load, confirms it, tracks it and invoices it. Here is exactly what happens."
            />
          </div>

          <ol className="border-t border-graphite-line lg:col-span-7 lg:col-start-6">
            {loadStages.map((stage) => (
              <li
                key={stage.id}
                data-step={stage.id}
                className="grid grid-cols-1 gap-3 border-b border-graphite-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-2">
                  <span className="label text-amber">{stage.number}</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="wide font-display text-h4 font-bold text-paper">
                    {stage.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-steel">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <LaneDivider className="mt-20" />
      </div>
    </section>
  );
}
