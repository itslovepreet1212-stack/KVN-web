"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Avoids a useLayoutEffect warning during server rendering. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CountUpProps = {
  value: number;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * A numeric stat that counts up when scrolled into view.
 *
 * The server renders the real value, so no-JS users, crawlers and reduced-
 * motion users all see the correct number. The animation only starts after
 * this component's own subtree has hydrated.
 */
export function CountUp({ value, className, style }: CountUpProps) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const state = { value: 0 };
    el.textContent = "0";
    const tween = gsap.to(state, {
      value,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(state.value));
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value]);

  return (
    <dd
      ref={ref}
      className={className}
      style={style}
      data-countup={String(value)}
    >
      {value}
    </dd>
  );
}
