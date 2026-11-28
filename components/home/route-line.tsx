"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Avoids a useLayoutEffect warning during server rendering. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RouteLineProps = { d: string };

/**
 * The decorative route line draws itself once on load.
 *
 * This is its own client component so the effect mutates only a node this
 * component rendered — never a server-rendered node owned by another
 * segment. That keeps hydration clean.
 */
export function RouteLine({ d }: RouteLineProps) {
  const ref = useRef<SVGPathElement>(null);

  useIsoLayoutEffect(() => {
    const path = ref.current;
    if (!path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.1,
      ease: "power2.inOut",
      delay: 0.25,
    });

    return () => {
      tween.kill();
      gsap.set(path, { clearProps: "strokeDasharray,strokeDashoffset" });
    };
  }, []);

  return (
    <path
      ref={ref}
      id="route-line"
      d={d}
      stroke="var(--color-signal)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="1 0"
    />
  );
}
