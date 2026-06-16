"use client";

import dynamic from "next/dynamic";
import { useState, type FormEvent } from "react";
import { RevealText, FadeIn } from "@/components/ui/RevealText";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { GhostIndex } from "@/components/ui/GhostIndex";
import { meta } from "@/data/meta";

const ContactAmbient = dynamic(() => import("@/components/canvas/ContactAmbient"), {
  ssr: false,
  loading: () => null,
});

const LINK_CARDS = [
  { label: "EMAIL", href: `mailto:${meta.links.email}` },
  { label: "GITHUB", href: meta.links.github },
  { label: "LINKEDIN", href: meta.links.linkedin },
  { label: "RESUME", href: meta.links.resume },
];

type SendState = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [state, setState] = useState<SendState>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 503) {
        // No email provider configured — fall back to the user's mail client
        const subject = encodeURIComponent(`[Portfolio] ${data.type} — ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
        window.location.href = `mailto:${meta.links.email}?subject=${subject}&body=${body}`;
        setState("idle");
        return;
      }
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Something went wrong. Try the email link instead.");
      }
      setState("sent");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const inputClass =
    "w-full border-b border-wire bg-transparent py-3 text-signal outline-none transition-colors placeholder:text-trace focus:border-plasma";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden px-6 py-24 md:px-12 md:py-40">
      {/* Ambient globe — decorative, desktop only */}
      <div aria-hidden className="pointer-events-none absolute right-[-60px] top-24 hidden h-[280px] w-[280px] opacity-70 lg:block">
        <ContactAmbient />
      </div>

      <GhostIndex className="left-0 top-8">08</GhostIndex>
      <div className="relative mx-auto max-w-[1440px]">
        <RevealText as="p" className="label mb-4">
          CONTACT /08
        </RevealText>
        <h2 id="contact-heading" className="t-display max-w-3xl text-signal">
          <RevealText as="span">Let&rsquo;s build</RevealText>
          <RevealText as="span" delay={0.08}>something</RevealText>
          <RevealText as="span" delay={0.16}>
            <span className="text-plasma">that matters.</span>
          </RevealText>
        </h2>
        <FadeIn>
          <p className="mt-6 max-w-md text-ghost">
            Or at least something that doesn&rsquo;t go down on a Friday night.
          </p>
        </FadeIn>

        <FadeIn stagger={0.08} className="mt-14 grid grid-cols-2 gap-3 md:max-w-2xl md:grid-cols-4">
          {LINK_CARDS.map((link) => (
            <MagneticElement key={link.label} strength={0.15} className="!block">
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="surface block px-4 py-5 font-mono text-xs tracking-[0.2em] text-signal"
              >
                {link.label} <span className="text-plasma">↗</span>
              </a>
            </MagneticElement>
          ))}
        </FadeIn>

        <FadeIn className="mt-20 max-w-2xl">
          <p className="label mb-8">OR SEND A MESSAGE</p>
          <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <input name="name" required maxLength={100} placeholder="name" aria-label="Name" className={inputClass} />
              <input name="email" type="email" required maxLength={200} placeholder="email" aria-label="Email" className={inputClass} />
            </div>
            <input name="company" maxLength={100} placeholder="company (optional)" aria-label="Company" className={inputClass} />
            <textarea
              name="message"
              required
              maxLength={4000}
              rows={4}
              placeholder="message"
              aria-label="Message"
              className={`${inputClass} resize-none`}
            />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <select name="type" aria-label="Inquiry type" className="border-b border-wire bg-transparent py-3 font-mono text-xs tracking-[0.15em] text-ghost outline-none focus:border-plasma">
                <option className="bg-obsidian">FDE / FULL-TIME</option>
                <option className="bg-obsidian">CONSULTING</option>
                <option className="bg-obsidian">SOMETHING ELSE</option>
              </select>
              <MagneticElement>
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="rounded-full border border-plasma bg-plasma/10 px-8 py-3 font-mono text-xs tracking-[0.2em] text-plasma transition-shadow duration-300 hover:[box-shadow:var(--glow-plasma)] disabled:opacity-50"
                >
                  {state === "sending" ? "SENDING…" : "SEND MESSAGE →"}
                </button>
              </MagneticElement>
            </div>
            <p aria-live="polite" className="min-h-5 font-mono text-xs tracking-[0.1em]">
              {state === "sent" && <span className="text-impact">MESSAGE SENT. I&rsquo;LL BE IN TOUCH.</span>}
              {state === "error" && <span className="text-warm">{error}</span>}
            </p>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
