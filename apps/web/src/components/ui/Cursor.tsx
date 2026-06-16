"use client";

import { useEffect, useRef } from "react";
import { lerp } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * Two-layer custom cursor: instant dot + lagging ring.
 * Ring expands over links/buttons; squishes on click. Fine pointers only.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;

    document.body.dataset.customCursor = "true";
    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let ringScale = 1;
    let targetScale = 1;
    let pressed = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']");
      targetScale = interactive ? 1.6 : 1;
      dot.style.opacity = interactive ? "0" : "1";
      ring.style.background = interactive ? "rgba(79,172,254,0.1)" : "transparent";
    };
    const onDown = () => { pressed = true; };
    const onUp = () => { pressed = false; };

    const tick = () => {
      rx = lerp(rx, mx, 0.16);
      ry = lerp(ry, my, 0.16);
      ringScale = lerp(ringScale, pressed ? targetScale * 0.8 : targetScale, 0.2);
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      ring.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0) scale(${ringScale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      delete document.body.dataset.customCursor;
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[50] hidden [@media(pointer:fine)]:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-plasma transition-opacity duration-150"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-10 w-10 rounded-full border border-plasma/70"
      />
    </div>
  );
}
