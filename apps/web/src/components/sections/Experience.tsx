"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { RevealText } from "@/components/ui/RevealText";
import { Tag } from "@/components/ui/Tag";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { experience } from "@/data/experience";
import type { Experience as ExperienceItem } from "@/types";
import { cn } from "@/lib/utils";

const TECH_PREVIEW = 8;

function ExperiencePanel({ item }: { item: ExperienceItem }) {
  const extraTech = Math.max(0, item.techStack.length - TECH_PREVIEW);
  return (
    <div className="flex flex-col gap-6 p-6 md:p-10">
      <div>
        <p className="font-mono text-xs tracking-[0.15em] text-plasma">
          {item.role.toUpperCase()}
        </p>
        <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ghost">
          {item.period.start} — {item.period.end} · {item.location.toUpperCase()}
        </p>
      </div>
      <hr className="border-wire" />
      <p className="text-sm leading-relaxed text-ghost">{item.summary}</p>

      {item.impact.length > 0 && (
        <div>
          <span className="label mb-3 block !text-[0.65rem]">IMPACT</span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {item.impact.map((impact) => (
              <div key={impact.metric} className="border border-wire bg-void/50 p-3">
                <span className="block font-mono text-sm text-impact">{impact.metric}</span>
                <span className="mt-0.5 block text-xs text-ghost">{impact.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {item.techStack.slice(0, TECH_PREVIEW).map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
        {extraTech > 0 && (
          <span className="rounded border border-trace px-2 py-0.5 font-mono text-[10px] text-ghost">
            +{extraTech} more
          </span>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        sectionRef.current!.querySelectorAll(".exp-tab"),
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        },
      );
    },
    { scope: sectionRef as React.RefObject<HTMLElement> },
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative px-6 py-24 md:px-12 md:py-40"
    >
      <div aria-hidden className="bg-blueprint absolute inset-0" />
      <GhostIndex className="right-0 top-8">03</GhostIndex>

      <div className="relative mx-auto w-full max-w-[1440px]">
        <RevealText as="p" className="label mb-4">
          EXPERIENCE /03
        </RevealText>
        <RevealText as="h2" className="t-display mb-12 text-signal">
          <span id="experience-heading">Where I&rsquo;ve been deployed</span>
        </RevealText>

        <div className="overflow-hidden border border-wire lg:grid lg:grid-cols-[260px_1fr]">
          {/* Company tab strip — horizontal on mobile, vertical on desktop */}
          <div className="flex overflow-x-auto border-b border-wire lg:flex-col lg:overflow-x-visible lg:border-b-0 lg:border-r">
            {experience.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(i)}
                aria-selected={activeIndex === i}
                className={cn(
                  "exp-tab relative shrink-0 border-b-2 px-5 py-4 text-left opacity-0",
                  "transition-colors duration-200 hover:bg-slate-deep/60",
                  "lg:border-b-0 lg:border-l-2 lg:border-b-wire",
                  activeIndex === i
                    ? "border-plasma bg-slate-deep lg:border-l-plasma"
                    : "border-transparent hover:border-wire",
                )}
              >
                <span
                  className={cn(
                    "block font-display text-sm font-semibold transition-colors",
                    activeIndex === i ? "text-plasma" : "text-signal",
                  )}
                >
                  {item.company}
                </span>
                <span className="mt-0.5 block font-mono text-[9px] tracking-[0.12em] text-ghost">
                  {item.period.start} — {item.period.end}
                </span>
                {item.current && (
                  <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.1em] text-impact">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-impact" />
                    CURRENT
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content panel */}
          <ExperiencePanel item={experience[activeIndex]} />
        </div>
      </div>
    </section>
  );
}
