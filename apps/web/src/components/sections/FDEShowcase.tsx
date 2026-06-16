"use client";

import { RevealText, FadeIn } from "@/components/ui/RevealText";
import { Tag } from "@/components/ui/Tag";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { CornerTicks } from "@/components/ui/CornerTicks";
import { DeploymentFlow } from "@/components/sections/DeploymentFlow";
import { caseStudies } from "@/data/caseStudies";

/**
 * THE DIFFERENTIATOR. Case files from the field — each one a
 * full-screen panel: stakes, the real problem, the build, the numbers.
 */
export function FDEShowcase() {
  return (
    <section id="field-notes" aria-labelledby="fde-heading" className="relative bg-void/60 py-24 md:py-40">
      <GhostIndex className="right-0 top-12">06</GhostIndex>
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12">
        <RevealText as="p" className="label mb-4">
          CASE FILES /06
        </RevealText>
        <RevealText as="h2" className="t-display mb-6 text-signal">
          <span id="fde-heading">Dispatches from the field</span>
        </RevealText>
        <FadeIn>
          <p className="mb-20 max-w-xl text-ghost">
            What forward deployment actually looks like: ambiguous briefs, production fires,
            and contracts that depend on the next 48 hours.
          </p>
        </FadeIn>

        <div className="flex flex-col gap-24 md:gap-40">
          {caseStudies.map((cs) => (
            <article
              key={cs.id}
              aria-label={`Case study ${cs.index}: ${cs.client}`}
              className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16"
            >
              <div>
                <FadeIn>
                  <p className="label mb-6">
                    CASE STUDY {cs.index} · {cs.industry.toUpperCase()} ·{" "}
                    <span className="text-warm">{cs.timeToResolve.toUpperCase()}</span>
                  </p>
                </FadeIn>
                <RevealText as="blockquote" className="t-heading text-signal">
                  &ldquo;{cs.quote}&rdquo;
                </RevealText>
                <FadeIn className="mt-8 grid grid-cols-2 gap-3">
                  {cs.impact.map((impact) => (
                    <div key={impact.metric} className="relative border border-wire bg-obsidian p-4">
                      <CornerTicks color="border-trace" />
                      <span className="label block !text-[0.6rem]">{impact.metric}</span>
                      <span className="mt-1 block font-mono text-lg text-impact">
                        {impact.delta}
                      </span>
                    </div>
                  ))}
                </FadeIn>
              </div>

              <FadeIn stagger={0.12} className="flex flex-col gap-6">
                <div>
                  <span className="label mb-2 block !text-plasma">THE PROBLEM</span>
                  <p className="text-sm text-ghost md:text-base">{cs.problem}</p>
                </div>
                <div>
                  <span className="label mb-2 block !text-plasma">WHAT I DID</span>
                  <p className="text-sm text-ghost md:text-base">{cs.actions}</p>
                  <div className="mt-6">
                    <DeploymentFlow />
                  </div>
                </div>
                <div>
                  <span className="label mb-2 block !text-plasma">OUTCOME</span>
                  <p className="text-sm text-signal/90 md:text-base">{cs.outcome}</p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-wire pt-5">
                  {cs.techUsed.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </FadeIn>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
