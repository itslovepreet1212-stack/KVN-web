"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Layout effect on the client, plain effect during SSR
 * (useLayoutEffect warns when it runs on the server).
 */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealProps = {
  children: React.ReactNode;
  /** Delay before the reveal fires, in ms. */
  delay?: number;
  /** Distance the content travels, in px. */
  distance?: number;
  className?: string;
  /** Once revealed, stay revealed (default true). */
  once?: boolean;
};

/**
 * Fades/slides content in when it first enters the viewport.
 *
 * Safety rules:
 *  - Content is visible in the HTML by default, so no-JS and crawlers
 *    always see it.
 *  - The hidden state is applied by JS before paint, and only when the
 *    user has not asked for reduced motion.
 *  - Uses IntersectionObserver; styles are set directly on the node
 *    (no React state, no cascading renders).
 */
export function Reveal({
  children,
  delay = 0,
  distance = 24,
  className,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect the OS-level reduced-motion setting: never hide content.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const hide = () => {
      node.style.opacity = "0";
      node.style.transform = `translateY(${distance}px)`;
    };
    const show = () => {
      node.style.opacity = "1";
      node.style.transform = "translateY(0)";
    };

    // Hide before the browser paints, so there is no flash of content.
    hide();
    node.style.transitionDelay = `${delay}ms`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            hide();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, delay, distance]);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-slowest ease-out-quart",
        className,
      )}
      data-reveal=""
    >
      {children}
    </div>
  );
}
