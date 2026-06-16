import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-obsidian px-6 text-center">
      <p className="font-mono text-sm tracking-[0.3em] text-trace">SIGNAL LOST</p>
      <h1 className="t-hero text-signal [text-shadow:var(--glow-plasma)]">404</h1>
      <p className="max-w-sm text-ghost">
        This sector of the deep field is empty. Even the Hubble couldn&rsquo;t find anything here.
      </p>
      <Link
        href="/"
        className="rounded-full border border-plasma bg-plasma/10 px-7 py-3 font-mono text-xs tracking-[0.2em] text-plasma transition-shadow hover:[box-shadow:var(--glow-plasma)]"
      >
        RETURN TO BASE →
      </Link>
    </main>
  );
}
