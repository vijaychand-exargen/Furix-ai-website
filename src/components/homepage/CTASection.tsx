"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="cta" className="relative py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="grid-pattern absolute inset-0 opacity-[0.15]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(224,40,46,0.18), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-2/40 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Limited early access
            </span>
          </div>
          <h2 className="mt-6 text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Ready to see Furix AI in action?
          </h2>
          <p className="mt-5 text-[17px] text-fg-muted">
            No credit card. No agents. First scan in 5 minutes.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="mt-10 mx-auto flex w-full max-w-lg flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-md border border-border-default bg-surface-1 px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle focus-ring focus:border-brand-red/50"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brand-red px-6 text-sm font-medium text-white border border-brand-red transition-[background,box-shadow,transform] duration-[var(--dur-default)] ease-[var(--ease-out-expo)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)] active:translate-y-px disabled:opacity-50 disabled:pointer-events-none focus-ring"
            >
              {status === "loading" ? "Submitting…" : "Request Early Access"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {status === "success" && (
            <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.12em] text-success">
              <span className="inline-block mr-1.5 h-1.5 w-1.5 rounded-full bg-success align-middle" />
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          )}
          {status === "error" && (
            <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.12em] text-critical">
              Something went wrong. Try again.
            </p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
