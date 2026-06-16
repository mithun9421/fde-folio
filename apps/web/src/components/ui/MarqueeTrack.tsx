"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { clamp, lerp } from "@/lib/utils";

const ITEMS = [
  "FORWARD DEPLOYED",
  "FULL-STACK",
  "ENTERPRISE",
  "AI SYSTEMS",
  "PRODUCTION CRITICAL",
  "ON-SITE",
];

/**
 * Infinite ticker between hero and about. Scroll velocity skews the
 * strip like stretched fabric — straight at rest, sheared mid-flick.
 */
export function MarqueeTrack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = trackRef.current!;
      gsap.to(track, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });

      let skew = 0;
      const tick = () => {
        const target = clamp(scrollState.velocity * -0.35, -20, 20);
        skew = lerp(skew, target, 0.12);
        gsap.set(wrapRef.current, { skewX: skew });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: wrapRef },
  );

  const strip = ITEMS.map((item) => `${item} · `).join(" ");

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="overflow-hidden border-y border-wire bg-void py-4"
    >
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((i) => (
          <span key={i} className="label pr-2 !text-trace">
            {strip} {strip}
          </span>
        ))}
      </div>
    </div>
  );
}
