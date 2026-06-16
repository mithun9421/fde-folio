"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const STEPS = ["CLIENT", "DISCOVERY", "ARCHITECTURE", "BUILD", "DEPLOY", "MEASURE"];
const STEP_GAP = 150;
const WIDTH = STEP_GAP * (STEPS.length - 1) + 80;

/** SVG flow that draws itself on scroll entry — segment by segment. */
export function DeploymentFlow() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const svg = ref.current!;
      const segments = svg.querySelectorAll<SVGLineElement>("[data-segment]");
      const nodes = svg.querySelectorAll("[data-node]");
      const labels = svg.querySelectorAll("[data-step-label]");

      segments.forEach((seg) => {
        const len = seg.getTotalLength();
        gsap.set(seg, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: svg, start: "top 85%" },
      });
      STEPS.forEach((_, i) => {
        tl.fromTo(
          nodes[i],
          { scale: 0, transformOrigin: "center" },
          { scale: 1, duration: 0.4, ease: "back.out(2.5)" },
          i * 0.28,
        ).fromTo(labels[i], { opacity: 0 }, { opacity: 1, duration: 0.3 }, i * 0.28 + 0.15);
        if (i < segments.length) {
          tl.to(segments[i], { strokeDashoffset: 0, duration: 0.32, ease: "none" }, i * 0.28 + 0.1);
        }
      });
    },
    { scope: ref as React.RefObject<SVGSVGElement> },
  );

  return (
    <div className="overflow-x-auto">
      <svg
        ref={ref}
        viewBox={`0 0 ${WIDTH} 80`}
        className="h-auto w-full min-w-[560px]"
        aria-label={`Deployment flow: ${STEPS.join(", ")}`}
        role="img"
      >
        {STEPS.map((step, i) => {
          const x = 40 + i * STEP_GAP;
          const last = i === STEPS.length - 1;
          return (
            <g key={step}>
              {!last && (
                <line
                  data-segment
                  x1={x + 12}
                  y1={36}
                  x2={x + STEP_GAP - 12}
                  y2={36}
                  stroke="var(--trace)"
                  strokeWidth={1.5}
                />
              )}
              <circle
                data-node
                cx={x}
                cy={36}
                r={7}
                fill="var(--obsidian)"
                stroke={last ? "var(--impact-green)" : "var(--plasma)"}
                strokeWidth={1.5}
              />
              <circle cx={x} cy={36} r={2.5} fill={last ? "var(--impact-green)" : "var(--plasma)"} data-node />
              <text
                data-step-label
                x={x}
                y={68}
                textAnchor="middle"
                fill="var(--ghost)"
                style={{ font: "9px var(--font-fragment-mono), monospace", letterSpacing: "0.15em" }}
              >
                {step}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
