"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useAppStore } from "@/lib/store";
import { meta } from "@/data/meta";

const ASCII = String.raw`
███╗   ███╗ ███╗   ███╗
████╗ ████║ ████╗ ████║
██╔████╔██║ ██╔████╔██║
██║╚██╔╝██║ ██║╚██╔╝██║
██║ ╚═╝ ██║ ██║ ╚═╝ ██║
╚═╝     ╚═╝ ╚═╝     ╚═╝`;

/**
 * The handshake. ~3 seconds: counter → ASCII initials → name →
 * loading bar → role → curtain split revealing the hero.
 */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const setLoaderDone = useAppStore((s) => s.setLoaderDone);

  useGSAP(
    () => {
      const root = ref.current!;
      if (prefersReducedMotion()) {
        gsap.set(root, { display: "none" });
        setLoaderDone();
        return;
      }

      document.documentElement.style.overflow = "hidden";
      const counterEl = root.querySelector(".loader-counter") as HTMLElement;
      const asciiEl = root.querySelector(".loader-ascii") as HTMLElement;
      const counter = { val: 0 };

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          document.documentElement.style.overflow = "";
          gsap.set(root, { display: "none" });
        },
      });

      tl.to(counterEl, { opacity: 1, duration: 0.3 })
        .to(
          counter,
          {
            val: 100,
            duration: 2.2,
            ease: "power2.inOut",
            onUpdate: () => {
              counterEl.textContent = String(Math.round(counter.val)).padStart(3, "0");
            },
          },
          0,
        )
        .to(
          { chars: 0 },
          {
            chars: ASCII.length,
            duration: 0.7,
            ease: "none",
            onStart: () => gsap.set(asciiEl, { opacity: 1 }),
            onUpdate(this: gsap.core.Tween) {
              const progress = (this.targets()[0] as { chars: number }).chars;
              asciiEl.textContent = ASCII.slice(0, Math.round(progress));
            },
          },
          0.3,
        )
        .to(asciiEl, { filter: "blur(8px)", opacity: 0, duration: 0.4 }, "+=0.25")
        .fromTo(
          ".loader-name span",
          { yPercent: 110, rotateX: -50 },
          { yPercent: 0, rotateX: 0, stagger: 0.05, duration: 0.7 },
          "-=0.2",
        )
        .fromTo(".loader-bar-fill", { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, "-=0.3")
        .fromTo(
          ".loader-role",
          { opacity: 0, letterSpacing: "0.8em" },
          { opacity: 1, letterSpacing: "0.15em", duration: 0.6 },
        )
        .fromTo(".loader-tagline", { opacity: 0 }, { opacity: 1, duration: 0.4 }, "+=0.1")
        .to(".loader-tagline", { opacity: 0, duration: 0.3 }, "+=0.5")
        .add(() => setLoaderDone(), "-=0.1")
        .to(".loader-curtain-left", { xPercent: -100, duration: 0.9, ease: "expo.inOut" })
        .to(".loader-curtain-right", { xPercent: 100, duration: 0.9, ease: "expo.inOut" }, "<")
        .to(".loader-content", { opacity: 0, duration: 0.3 }, "<");
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="fixed inset-0 z-[100]" aria-hidden>
      <div className="loader-curtain-left absolute inset-y-0 left-0 w-1/2 bg-void" />
      <div className="loader-curtain-right absolute inset-y-0 right-0 w-1/2 bg-void" />
      <div className="loader-content absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
        <span className="loader-counter font-mono text-sm tracking-[0.3em] text-trace opacity-0">
          000
        </span>
        <pre className="loader-ascii whitespace-pre font-mono text-[8px] leading-tight text-plasma opacity-0 sm:text-[11px]" />
        <div className="loader-name flex gap-[0.08em] overflow-hidden [perspective:600px]">
          {`${meta.name.first} ${meta.name.last}`.split("").map((ch, i) => (
            <span
              key={i}
              className="t-heading inline-block !font-bold text-signal"
              style={{ minWidth: ch === " " ? "0.4em" : undefined }}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
        <div className="h-px w-48 overflow-hidden bg-wire sm:w-64">
          <div className="loader-bar-fill h-full origin-left scale-x-0 bg-plasma" />
        </div>
        <span className="loader-role label !text-ghost opacity-0">
          Forward Deployed Engineer
        </span>
        <span className="loader-tagline font-mono text-xs tracking-[0.2em] text-plasma opacity-0">
          SYSTEMS. CUSTOMERS. CODE.
        </span>
      </div>
    </div>
  );
}
