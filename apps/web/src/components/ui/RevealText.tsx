"use client";

import { createElement, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Masked line reveal: children rise out of an overflow-hidden mask
 * when scrolled into view. Content remains visible without JS.
 */
type RevealTag = "div" | "p" | "span" | "h1" | "h2" | "h3" | "blockquote";

export function RevealText({
  children,
  as: tag = "div",
  className,
  delay = 0,
  y = 105,
}: {
  children: ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const maskRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const inner = maskRef.current?.firstElementChild;
      if (!inner) return;
      gsap.from(inner, {
        yPercent: y,
        duration: 0.9,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: maskRef.current, start: "top 88%" },
      });
    },
    { scope: maskRef as React.RefObject<HTMLElement> },
  );

  return createElement(
    tag,
    { ref: maskRef, className: cn("reveal-mask", className) },
    <span>{children}</span>,
  );
}

/** Simple fade-up reveal for blocks of content. */
export function FadeIn({
  children,
  className,
  delay = 0,
  stagger = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const targets = stagger > 0 ? Array.from(ref.current.children) : ref.current;
      gsap.from(targets, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        delay,
        stagger,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export { ScrollTrigger };
