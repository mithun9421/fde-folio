"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Giant watermark numeral behind section headers — drifts on scroll
 * for cheap parallax depth.
 */
export function GhostIndex({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ref.current,
        { yPercent: 18 },
        {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    },
    { scope: ref as React.RefObject<HTMLElement> },
  );

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none font-display font-extrabold leading-none text-slate-mid/20",
        className,
      )}
      style={{ fontSize: "clamp(8rem, 20vw, 18rem)" }}
    >
      {children}
    </span>
  );
}
