"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/layout/SmoothScroller";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { meta } from "@/data/meta";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "work", label: "work" },
  { id: "about", label: "about" },
  { id: "contact", label: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });

  const goTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -40 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!overlayRef.current) return;
    if (open) {
      gsap.set(overlayRef.current, { display: "flex" });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        overlayRef.current.querySelectorAll("button"),
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: "expo.out", delay: 0.1 },
      );
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => gsap.set(overlayRef.current, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[20] transition-all duration-400",
          scrolled ? "border-b border-wire bg-slate-deep/80 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <nav
          className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12"
          aria-label="Primary"
        >
          <MagneticElement>
            <button
              onClick={() => lenis?.scrollTo(0) ?? window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-mono text-sm tracking-[0.2em] text-signal"
              aria-label="Back to top"
            >
              {meta.name.initials}
            </button>
          </MagneticElement>

          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <MagneticElement key={link.id} strength={0.2}>
                <button
                  onClick={() => goTo(link.id)}
                  className={cn(
                    "text-sm lowercase tracking-wide transition-colors duration-150",
                    active === link.id ? "text-plasma" : "text-ghost hover:text-signal",
                  )}
                >
                  {link.label}
                </button>
              </MagneticElement>
            ))}
          </div>

          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "h-px w-6 bg-signal transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-signal transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </nav>
        <div
          ref={progressRef}
          className="h-[2px] origin-left scale-x-0 bg-gradient-to-r from-plasma to-aurora"
        />
      </header>

      {/* Mobile overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[30] hidden flex-col items-start justify-center gap-6 bg-obsidian/[0.98] px-10 backdrop-blur"
      >
        {LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => goTo(link.id)}
            className={cn(
              "t-display text-left lowercase",
              active === link.id ? "text-plasma" : "text-signal",
            )}
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => setOpen(false)}
          className="label mt-8 !text-ghost"
          aria-label="Close menu"
        >
          [ close ]
        </button>
      </div>
    </>
  );
}

export { ScrollTrigger };
