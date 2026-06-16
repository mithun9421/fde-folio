"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useAppStore } from "@/lib/store";
import { useLenis } from "@/components/layout/SmoothScroller";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { meta } from "@/data/meta";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const loaderDone = useAppStore((s) => s.loaderDone);
  const lenis = useLenis();
  const [roleIndex, setRoleIndex] = useState(0);

  /* Entrance conductor — fires once when the loader curtain splits. */
  useGSAP(
    () => {
      if (!loaderDone || prefersReducedMotion()) return;
      const root = ref.current!;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        root.querySelectorAll(".hero-line span"),
        { yPercent: 110, rotateX: -40 },
        { yPercent: 0, rotateX: 0, duration: 1, stagger: 0.06 },
      )
        .fromTo(
          root.querySelectorAll(".hero-meta"),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          "-=0.5",
        )
        .add(() => root.classList.add("name-glow"), "+=1");
    },
    { scope: ref as React.RefObject<HTMLElement>, dependencies: [loaderDone] },
  );

  /* Morphing role: outgoing slides up, incoming rises from below. */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => {
      const el = roleRef.current;
      if (!el) return;
      gsap
        .timeline()
        .to(el, { yPercent: -110, duration: 0.4, ease: "expo.in" })
        .add(() => setRoleIndex((i) => (i + 1) % meta.roles.length))
        .set(el, { yPercent: 110 })
        .to(el, { yPercent: 0, duration: 0.5, ease: "expo.out" });
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -40 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const renderLine = (word: string) => (
    <span className="reveal-mask block [perspective:800px]">
      <span className="hero-line block">
        {word.split("").map((ch, i) => (
          <span key={i} className="inline-block will-change-transform">
            {ch}
          </span>
        ))}
      </span>
    </span>
  );

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col justify-center px-6 pt-24 md:px-12 [&.name-glow_h1]:[text-shadow:var(--glow-plasma)]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <h1 className="t-hero text-signal transition-[text-shadow] duration-1000">
          {renderLine(meta.name.first)}
        </h1>

        <div className="hero-meta mt-8 flex flex-col gap-2 border-y border-wire py-4 font-mono text-xs tracking-[0.15em] text-ghost sm:flex-row sm:items-center sm:gap-6">
          <span className="reveal-mask inline-block h-5 min-w-0 sm:min-w-[340px]">
            <span ref={roleRef} className="inline-block text-plasma">
              {meta.roles[roleIndex].toUpperCase()}
            </span>
          </span>
          <span className="hidden sm:inline text-trace">·</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-impact" />
            AVAILABLE
          </span>
          <span className="ml-auto hidden text-trace md:inline">[01/08]</span>
        </div>

        <p className="hero-meta mt-8 text-base text-signal/90 lg:whitespace-nowrap">
          &ldquo;{meta.tagline}&rdquo;
        </p>

        <div className="hero-meta mt-10 flex flex-wrap items-center gap-4">
          <MagneticElement>
            <button
              onClick={() => scrollTo("work")}
              className="group rounded-full border border-plasma bg-plasma/10 px-7 py-3 font-mono text-xs tracking-[0.2em] text-plasma transition-shadow duration-300 hover:[box-shadow:var(--glow-plasma)]"
            >
              VIEW WORK <span className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
            </button>
          </MagneticElement>
          <MagneticElement>
            <a
              href={meta.links.resume}
              className="group rounded-full border border-wire px-7 py-3 font-mono text-xs tracking-[0.2em] text-ghost transition-colors duration-300 hover:border-signal hover:text-signal"
            >
              RESUME <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </MagneticElement>
        </div>
      </div>

      <div className="hero-meta absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-trace">
        SCROLL
      </div>
      <div
        aria-hidden
        className="hero-meta absolute bottom-8 right-6 hidden flex-col items-end gap-1 font-mono text-[10px] tracking-[0.2em] text-trace md:right-12 lg:flex"
      >
        <span>SYS.STATUS // NOMINAL</span>
        <span>FIELD UNIT 01 · DEEP FIELD</span>
        <span className="text-plasma/60">▌▌▌▌▌▌▌▌░░ UPLINK 80%</span>
      </div>
    </section>
  );
}
