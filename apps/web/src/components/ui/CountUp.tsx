"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Metric counter: animates 0 → value on scroll entry, prefix/suffix assemble after. */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current || !numRef.current) return;
      const counter = { val: 0 };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
      tl.to(counter, {
        val: value,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
          numRef.current!.textContent = Math.round(counter.val).toLocaleString();
        },
      }).from(
        ref.current.querySelectorAll("[data-affix]"),
        { opacity: 0, y: 8, duration: 0.4, stagger: 0.1 },
        "-=0.6",
      );
    },
    { scope: ref as React.RefObject<HTMLElement> },
  );

  return (
    <span ref={ref} className={cn("font-mono tabular-nums", className)}>
      {prefix && <span data-affix>{prefix}</span>}
      <span ref={numRef}>{value.toLocaleString()}</span>
      {suffix && <span data-affix>{suffix}</span>}
    </span>
  );
}
