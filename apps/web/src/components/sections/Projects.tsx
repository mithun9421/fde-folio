"use client";

import { useRef, useState } from "react";
import { gsap, Flip, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { RevealText, FadeIn } from "@/components/ui/RevealText";
import { Tag } from "@/components/ui/Tag";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { projects, projectFilters } from "@/data/projects";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const SIZE_CLASSES: Record<Project["featuredSize"], string> = {
  large: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  standard: "",
};

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);

  /* 3D tilt on hover — desktop fine-pointer only. */
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(el, {
          rotateY: x * 6,
          rotateX: -y * 6,
          scale: 1.02,
          duration: 0.4,
          ease: "power2.out",
        });
      };
      const onLeave = () =>
        gsap.to(el, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.8, ease: "expo.out" });
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref as React.RefObject<HTMLElement> },
  );

  return (
    <button
      ref={ref}
      data-project-card
      onClick={onOpen}
      className={cn(
        "surface group relative flex min-h-[240px] flex-col justify-between gap-6 p-6 text-left will-change-transform [transform-style:preserve-3d] md:p-8",
        SIZE_CLASSES[project.featuredSize],
      )}
      style={{ "--accent": project.accent } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.14]"
        style={{ background: `radial-gradient(ellipse at 20% 0%, ${project.accent}, transparent 65%)` }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className="label !text-[0.65rem]" style={{ color: project.accent }}>
            {project.category.replace("-", " / ").toUpperCase()}
          </span>
          <span
            aria-hidden
            className="text-ghost transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal"
          >
            ↗
          </span>
        </div>
        <h3 className="t-heading mt-4 text-signal">{project.title}</h3>
        <p className="mt-2 max-w-md text-sm text-ghost">{project.tagline}</p>
      </div>
      <div className="relative flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        ref.current!.querySelector("article"),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "expo.out" },
      );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[30] flex items-end justify-center bg-void/80 backdrop-blur-md md:items-center"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <article
        className="max-h-[88svh] w-full max-w-2xl overflow-y-auto border border-wire bg-slate-deep p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <span className="label" style={{ color: project.accent }}>
              {project.category.replace("-", " / ").toUpperCase()}
            </span>
            <h3 className="t-display mt-2 !text-4xl text-signal">{project.title}</h3>
            <p className="mt-1 font-mono text-xs tracking-[0.15em] text-ghost">
              {project.role.toUpperCase()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="label shrink-0 border border-wire px-3 py-2 !text-ghost transition-colors hover:border-signal hover:!text-signal"
            aria-label="Close project details"
          >
            ESC
          </button>
        </div>
        <p className="mt-6 text-ghost">{project.description}</p>
        <div className="mt-6">
          <span className="label mb-3 block !text-[0.65rem]">OUTCOMES</span>
          <ul className="flex flex-col gap-2">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3 text-sm text-signal/90">
                <span className="text-impact">▸</span> {outcome}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        {(project.links.github || project.links.live) && (
          <div className="mt-8 flex gap-6 border-t border-wire pt-6">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs tracking-[0.2em] text-plasma hover:text-aurora"
              >
                GITHUB ↗
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs tracking-[0.2em] text-plasma hover:text-aurora"
              >
                LIVE ↗
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}

export function Projects() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  const changeFilter = (next: typeof filter) => {
    if (next === filter) return;
    if (prefersReducedMotion() || !gridRef.current) {
      setFilter(next);
      return;
    }
    const state = Flip.getState(gridRef.current.querySelectorAll("[data-project-card]"));
    setFilter(next);
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: "expo.out",
        stagger: 0.03,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }),
      });
    });
  };

  return (
    <section id="work" aria-labelledby="projects-heading" className="relative px-6 py-24 md:px-12 md:py-40">
      <div aria-hidden className="bg-blueprint absolute inset-0" />
      <GhostIndex className="right-0 top-10">04</GhostIndex>
      <div className="relative mx-auto max-w-[1440px]">
        <RevealText as="p" className="label mb-4">
          SELECTED WORK /04
        </RevealText>
        <RevealText as="h2" className="t-display mb-10 text-signal">
          <span id="projects-heading">Built. Shipped. Survived production.</span>
        </RevealText>

        <FadeIn className="mb-10 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => changeFilter(f.id)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.15em] transition-colors duration-200",
                filter === f.id
                  ? "border-plasma bg-plasma/10 text-plasma"
                  : "border-wire text-ghost hover:border-trace hover:text-signal",
              )}
              aria-pressed={filter === f.id}
            >
              {f.label.toUpperCase()}
            </button>
          ))}
        </FadeIn>

        <div
          ref={gridRef}
          className="grid auto-rows-[minmax(240px,auto)] grid-cols-1 gap-4 md:grid-cols-3"
        >
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setOpenProject(project)}
            />
          ))}
        </div>
      </div>

      {openProject && (
        <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  );
}
