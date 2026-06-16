"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";

const Terminal = dynamic(() => import("@/components/sections/Terminal"), { ssr: false });

/**
 * The easter egg. Terminal JS loads only after the first `~` / backtick
 * press — engineers will find it. They always do.
 */
export function TerminalLauncher() {
  const [mounted, setMounted] = useState(false);
  const { terminalOpen, setTerminalOpen } = useAppStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setMounted(true);
        setTerminalOpen(!useAppStore.getState().terminalOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setTerminalOpen]);

  useEffect(() => {
    if (terminalOpen) setMounted(true);
  }, [terminalOpen]);

  return mounted ? <Terminal /> : null;
}
