"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { RevealText, FadeIn } from "@/components/ui/RevealText";
import { CountUp } from "@/components/ui/CountUp";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { CornerTicks } from "@/components/ui/CornerTicks";
import { meta } from "@/data/meta";

export function About() {
  const portraitRef = useRef<HTMLDivElement>(null);

  /* Portrait panel: clip-path reveal on scroll entry, parallax tilt on mouse. */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const panel = portraitRef.current!;
      gsap.fromTo(
        panel,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.1,
          ease: "expo.inOut",
          scrollTrigger: { trigger: panel, start: "top 80%" },
        },
      );

      const inner = panel.querySelector(".portrait-inner");
      const onMove = (e: MouseEvent) => {
        const rect = panel.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(inner, { rotateY: x * 10, rotateX: -y * 10, duration: 0.6, ease: "power2.out" });
      };
      const onLeave = () => gsap.to(inner, { rotateX: 0, rotateY: 0, duration: 1.2, ease: "expo.out" });
      panel.addEventListener("mousemove", onMove);
      panel.addEventListener("mouseleave", onLeave);
      return () => {
        panel.removeEventListener("mousemove", onMove);
        panel.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: portraitRef },
  );

  return (
    <section id="about" aria-labelledby="about-heading" className="relative px-6 py-24 md:px-12 md:py-40">
      <GhostIndex className="right-0 top-8">02</GhostIndex>
      <div className="relative mx-auto max-w-[1440px]">
        <RevealText as="p" className="label mb-12">
          ABOUT /02
        </RevealText>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: portrait + metrics */}
          <div className="flex flex-col gap-8">
            <div
              ref={portraitRef}
              className="relative aspect-[4/5] max-w-md overflow-hidden border border-wire [perspective:900px]"
            >
              <CornerTicks />
              <div className="portrait-inner flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-deep via-slate-mid to-void will-change-transform">
                <span className="t-hero !text-[6rem] text-plasma/80 [text-shadow:var(--glow-plasma)]">
                  {meta.name.initials}
                </span>
                <span className="label !text-trace">FIELD UNIT // ACTIVE</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 flex justify-between border-t border-wire bg-void/70 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-ghost backdrop-blur">
                <span>{meta.location.toUpperCase()}</span>
                <span className="text-impact">● ONLINE</span>
              </div>
            </div>

            <FadeIn stagger={0.1} className="grid grid-cols-2 gap-3">
              {meta.metrics.map((metric) => (
                <div key={metric.label} className="surface p-5">
                  <CountUp
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    className="t-heading block !font-mono text-impact"
                  />
                  <span className="label mt-2 block !text-[0.65rem]">{metric.label}</span>
                </div>
              ))}
            </FadeIn>
          </div>

          {/* Right: pull quote + bio */}
          <div className="flex flex-col justify-center gap-8">
            <h2 id="about-heading" className="t-heading max-w-lg text-signal">
              <RevealText as="span">&ldquo;{meta.philosophy.lead}</RevealText>
              <RevealText as="span" delay={0.12}>
                <em className="not-italic text-plasma italic"> {meta.philosophy.emphasis}</em>&rdquo;
              </RevealText>
            </h2>

            <FadeIn stagger={0.12} className="flex max-w-lg flex-col gap-5 text-ghost">
              {meta.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </FadeIn>

            <FadeIn>
              <MagneticElement>
                <a
                  href={meta.links.resume}
                  className="inline-block border-b border-plasma pb-1 font-mono text-xs tracking-[0.2em] text-plasma transition-colors hover:text-aurora"
                >
                  DOWNLOAD CV ↗
                </a>
              </MagneticElement>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
