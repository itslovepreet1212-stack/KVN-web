"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { loadStages } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * "A load, start to finish" — pinned scroll-driven dispatch lifecycle.
 *
 * Preserves [data-timeline-section] and [data-timeline-sticky] for check:motion
 * while animating a live vertical progress beam and revealing each telemetry stage.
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
        const rail = section.querySelector<HTMLElement>("[data-timeline-rail]");
        if (!sticky || steps.length === 0) return;

        ScrollTrigger.create({
          trigger: section,
          start: "top top+=96",
          endTrigger: steps[steps.length - 1],
          end: "bottom center",
          pin: sticky,
          pinSpacing: false,
        });

        const reveals = steps.map((step) =>
          gsap.fromTo(
            step,
            { opacity: 0.35, x: 14 },
            {
              opacity: 1,
              x: 0,
              ease: "none",
              scrollTrigger: {
                trigger: step,
                start: "top 84%",
                end: "top 48%",
                scrub: true,
              },
            },
          ),
        );

        const railTween = rail
          ? gsap.fromTo(
              rail,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: steps[0],
                  endTrigger: steps[steps.length - 1],
                  start: "top 65%",
                  end: "bottom 55%",
                  scrub: true,
                },
              },
            )
          : null;

        return () => {
          for (const tween of reveals) {
            tween.scrollTrigger?.kill();
            tween.kill();
          }
          if (railTween) {
            railTween.scrollTrigger?.kill();
            railTween.kill();
          }
          gsap.set(steps, { clearProps: "opacity,transform" });
          if (rail) gsap.set(rail, { clearProps: "transform" });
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
      className="bg-paper text-ink"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div data-timeline-sticky="" className="self-start lg:col-span-4">
            <SectionHeading
              id="timeline-heading"
              label="03 — Load Execution"
              title="A load, start to finish."
              lede="From tender review to signed proof of delivery, these are the steps brokers and shippers can expect on each shipment."
            />

            <div className="mt-8 hidden rounded-xl border border-white/10 bg-paper-2/80 p-5 lg:block">
              <p className="label text-amber">Booking Process</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                Dispatch reviews tender details, confirms terms in writing, shares load updates,
                and collects delivery paperwork.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-7 lg:col-start-6">
            {/* Scroll-scrubbed progress rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-3 top-8 hidden w-[2px] bg-white/10 md:block"
            >
              <div
                data-timeline-rail=""
                className="h-full w-full origin-top bg-gradient-to-b from-accent-hi via-accent to-amber"
              />
            </div>

            <ol className="space-y-4">
              {loadStages.map((stage) => (
                <li
                  key={stage.id}
                  data-step={stage.id}
                  className="glass relative grid grid-cols-1 gap-3 p-6 md:ml-10 md:grid-cols-12 md:items-center md:gap-6 md:p-7"
                >
                  <div className="flex items-center gap-3 md:col-span-4">
                    <span className="record flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-accent-hi/40 bg-accent/15 text-xs text-amber">
                      {stage.number}
                    </span>
                    <span className="record text-[11px] tracking-wider text-muted">
                      {stage.tag}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-title font-semibold text-ink">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{stage.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <LaneDivider className="mt-16" tone="dark" />
      </div>
    </section>
  );
}
