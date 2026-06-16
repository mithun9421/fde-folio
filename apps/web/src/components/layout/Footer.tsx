import { meta } from "@/data/meta";

export function Footer() {
  return (
    <footer className="border-t border-wire bg-void">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
        <p className="font-mono text-xs tracking-[0.2em] text-trace">
          {meta.name.initials} — {new Date().getFullYear()}
        </p>
        <p className="font-mono text-xs tracking-[0.15em] text-trace">
          DESIGNED & BUILT IN THE FIELD · PRESS <span className="text-ghost">`</span> FOR THE
          TERMINAL
        </p>
        <p className="font-mono text-xs tracking-[0.2em] text-trace">
          {meta.location.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
