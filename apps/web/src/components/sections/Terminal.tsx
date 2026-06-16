"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useAppStore } from "@/lib/store";
import { meta } from "@/data/meta";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills, skillCategories } from "@/data/skills";

const BANNER = [
  "FDE://terminal v1.0 — type 'help' for commands, 'exit' to close.",
  "",
];

const cardLine = (text: string): string => `│  ${text.padEnd(36).slice(0, 36)}│`;
const ASCII_CARD = [
  "┌──────────────────────────────────────┐",
  cardLine(`${meta.name.first.toUpperCase()} ${meta.name.last.toUpperCase()}`),
  cardLine("FORWARD DEPLOYED ENGINEER"),
  cardLine(meta.location),
  cardLine("STATUS: AVAILABLE"),
  "└──────────────────────────────────────┘",
];

const COFFEE = [
  "      ( (",
  "       ) )",
  "    ........",
  "    |      |]",
  "    \\      /",
  "     `----'",
  "  Brewed at 2AM, like all good fixes.",
];

function runCommand(input: string): string[] {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const arg = args.join(" ").toLowerCase();

  switch (cmd.toLowerCase()) {
    case "help":
      return [
        "AVAILABLE COMMANDS:",
        "  whoami          bio card",
        "  skills [cat]    skill list with proficiency bars",
        "  experience      work timeline",
        "  projects        project list",
        "  impact          the numbers",
        "  contact         how to reach me",
        "  sudo hire me    you know you want to",
        "  coffee · 42 · clear · exit",
      ];
    case "whoami":
      return [...ASCII_CARD, "", meta.tagline];
    case "skills": {
      const list = skills.filter((s) => !arg || s.category.includes(arg) ||
        skillCategories.find((c) => c.id === s.category)?.label.toLowerCase().includes(arg));
      if (list.length === 0) return [`no skills match '${arg}'`];
      return list.map(
        (s) => `  ${s.name.padEnd(22)} ${"█".repeat(s.proficiency)}${"░".repeat(5 - s.proficiency)}`,
      );
    }
    case "experience":
      return experience.flatMap((e) => [
        `  ${e.period.start}–${e.period.end}  ${e.company} — ${e.role}`,
        `             ${e.summary}`,
        "",
      ]);
    case "projects":
      return projects.map((p) => `  ${p.title.padEnd(26)} ${p.tagline}`);
    case "impact":
      return meta.metrics.map(
        (m) => `  ${(m.prefix ?? "") + m.value + (m.suffix ?? "")}`.padEnd(10) + `  ${m.label}`,
      );
    case "contact":
      return [`  email:    ${meta.links.email}`, `  github:   ${meta.links.github}`, `  linkedin: ${meta.links.linkedin}`];
    case "sudo":
      if (arg === "hire me") {
        return [
          "  ★ ☆ ★ ☆ ★ ☆ ★ ☆ ★ ☆ ★",
          "  EXCELLENT DECISION.",
          "  Opening the contact section…",
          "  ★ ☆ ★ ☆ ★ ☆ ★ ☆ ★ ☆ ★",
          "@@SCROLL_CONTACT",
        ];
      }
      return [`sudo: ${arg || "(nothing)"}: permission denied. Try 'sudo hire me'.`];
    case "cd":
      return ["Permission denied. But I like your style."];
    case "rm":
      return ["Nice try. This runs in a sandbox."];
    case "coffee":
      return COFFEE;
    case "42":
      return ["The Answer to the Ultimate Question of Life, the Universe, and production incidents."];
    case "clear":
      return ["@@CLEAR"];
    case "exit":
      return ["@@EXIT"];
    case "":
      return [];
    default:
      return [`command not found: ${cmd}. Try 'help'.`];
  }
}

export default function Terminal() {
  const { terminalOpen, setTerminalOpen } = useAppStore();
  const drawerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>(BANNER);
  const [value, setValue] = useState("");

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (terminalOpen) {
      gsap.set(drawer, { display: "block" });
      if (!prefersReducedMotion()) {
        gsap.fromTo(drawer, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "expo.out" });
      }
      inputRef.current?.focus();
    } else {
      const hide = () => gsap.set(drawer, { display: "none" });
      if (prefersReducedMotion()) hide();
      else gsap.to(drawer, { yPercent: 100, duration: 0.4, ease: "expo.in", onComplete: hide });
    }
  }, [terminalOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const submit = () => {
    const output = runCommand(value);
    let next = [...lines, `> ${value}`, ...output.filter((l) => !l.startsWith("@@"))];
    if (output.includes("@@CLEAR")) next = [];
    setLines(next);
    setValue("");
    if (output.includes("@@EXIT")) setTerminalOpen(false);
    if (output.includes("@@SCROLL_CONTACT")) {
      setTerminalOpen(false);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={drawerRef}
      role="dialog"
      aria-label="Interactive terminal"
      className="crt fixed inset-x-0 bottom-0 z-[30] hidden h-[60svh] border-t border-wire bg-void/[0.97] backdrop-blur-xl md:h-[50svh]"
    >
      <div className="relative z-[2] flex h-full flex-col p-4 font-mono text-[13px] leading-relaxed text-signal/90 md:p-6">
        <div className="mb-2 flex items-center justify-between border-b border-wire pb-2">
          <span className="text-[10px] tracking-[0.3em] text-plasma">FDE://TERMINAL</span>
          <button
            onClick={() => setTerminalOpen(false)}
            className="text-[10px] tracking-[0.2em] text-ghost hover:text-signal"
          >
            [ ESC ]
          </button>
        </div>
        <div ref={scrollRef} className="flex-1 overflow-y-auto" aria-live="polite">
          {lines.map((line, i) => (
            <pre key={i} className="whitespace-pre-wrap font-mono">
              {line || " "}
            </pre>
          ))}
        </div>
        <form
          className="mt-2 flex items-center gap-2 border-t border-wire pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <span className="text-plasma">{">"}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setTerminalOpen(false);
            }}
            className="flex-1 bg-transparent outline-none placeholder:text-trace"
            placeholder="help"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
          <span className="blink text-plasma">▊</span>
        </form>
      </div>
    </div>
  );
}
