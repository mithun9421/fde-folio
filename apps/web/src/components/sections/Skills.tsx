"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { RevealText, FadeIn } from "@/components/ui/RevealText";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { CornerTicks } from "@/components/ui/CornerTicks";
import { skills, skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { cn } from "@/lib/utils";

const SkillConstellation = dynamic(
  () => import("@/components/canvas/SkillConstellation"),
  { ssr: false, loading: () => null },
);

const LEVEL_LABELS: Record<number, string> = {
  5: "EXPERT",
  4: "ADVANCED",
  3: "PROFICIENT",
  2: "WORKING",
  1: "FAMILIAR",
};

function CategoryBlock({
  category,
  index,
  active,
  onToggle,
}: {
  category: (typeof skillCategories)[number];
  index: number;
  active: SkillCategory | null;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const items = skills.filter((s) => s.category === category.id);
  const dimmed = active !== null && active !== category.id;

  /* Gauges sweep to their level when the block scrolls into view. */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const fills = ref.current!.querySelectorAll<HTMLElement>(".gauge-fill");
      gsap.fromTo(
        fills,
        { scaleX: 0 },
        {
          scaleX: (i) => items[i].proficiency / 5,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn(
        "border-b border-wire transition-opacity duration-300",
        dimmed && "opacity-30",
      )}
    >
      <button
        onClick={onToggle}
        aria-pressed={active === category.id}
        className="group flex w-full items-baseline gap-4 py-5 text-left"
      >
        <span className="font-mono text-[11px] tracking-[0.2em] text-trace">
          0{index + 1}
        </span>
        <span
          aria-hidden
          className="inline-block h-2 w-2 self-center rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_12px_currentColor]"
          style={{ background: category.color, color: category.color }}
        />
        <h3 className="t-heading !text-lg text-signal transition-colors group-hover:text-plasma">
          {category.label}
        </h3>
        <span className="ml-auto font-mono text-[11px] tracking-[0.2em] text-trace">
          {String(items.length).padStart(2, "0")} NODES
        </span>
      </button>

      <div className="flex flex-col gap-4 pb-6 pl-10">
        {items.map((skill) => (
          <div key={skill.id} className="group/row grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 sm:grid-cols-[200px_1fr_88px]">
            <span className="text-sm text-signal/85 transition-colors group-hover/row:text-signal">
              {skill.name}
            </span>
            <div className="gauge-track col-span-2 sm:col-span-1">
              <span
                className="gauge-fill"
                style={{
                  background: `linear-gradient(90deg, ${category.color}55, ${category.color})`,
                  ["--gauge" as string]: skill.proficiency / 5,
                }}
              />
            </div>
            <span className="hidden text-right font-mono text-[10px] tracking-[0.18em] text-ghost sm:block">
              {LEVEL_LABELS[skill.proficiency]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<SkillCategory | null>(null);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-6 py-24 md:px-12 md:py-40"
    >
      <GhostIndex className="right-0 top-10">05</GhostIndex>

      <div className="relative mx-auto max-w-[1440px]">
        <RevealText as="p" className="label mb-4">
          SKILLS /05
        </RevealText>
        <RevealText as="h2" className="t-display mb-4 text-signal">
          <span id="skills-heading">The constellation</span>
        </RevealText>
        <FadeIn>
          <p className="mb-14 max-w-md text-ghost">
            Every skill is a node. The edges are where they reinforce each other —
            select a system to isolate it.
          </p>
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* 3D star map — decorative; the spec sheet alongside is the accessible source */}
          <div className="hidden md:block">
            <FadeIn className="lg:sticky lg:top-24">
              <div className="relative h-[420px] border border-wire bg-void/40 lg:h-[560px]">
                <CornerTicks />
                <SkillConstellation activeCategory={active} />
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-wire bg-void/70 px-4 py-2 backdrop-blur">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-trace">
                    SKILL.GRAPH // {skills.length} NODES
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-trace">
                    DRAG TO ORBIT
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Editorial spec sheet */}
          <div className="border-t border-wire">
            {skillCategories.map((category, i) => (
              <CategoryBlock
                key={category.id}
                category={category}
                index={i}
                active={active}
                onToggle={() => setActive(active === category.id ? null : category.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
