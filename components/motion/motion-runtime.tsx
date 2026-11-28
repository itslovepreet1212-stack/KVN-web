"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Lenis from "lenis";

/**
 * Site-wide smooth scrolling only.
 *
 * Every animation that mutates page DOM lives in the component that owns
 * that DOM (RouteLine, CountUp, LoadTimeline, Reveal). This runtime used to
 * reach into those nodes from the root layout, which mutated
 * server-rendered content before it hydrated and caused a React mismatch.
 *
 * Reduced motion: Lenis never starts.
 */
export function MotionRuntime() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
