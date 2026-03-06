"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "./ui/ScrollReveal";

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
    <section id="cta" className="relative py-28 md:py-36">
      <div className="grid-pattern absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-3xl px-8 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Ready to see Furix AI in action?
          </h2>
          <p className="mt-6 text-lg text-text-secondary md:text-xl">
            No credit card. No agents. First scan in 5 minutes.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <input
              type="email"
              required
              placeholder="Your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-border-custom bg-bg-secondary px-5 py-4 text-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/30 sm:w-96"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-lg bg-accent-cyan px-8 py-4 text-lg font-semibold text-bg-primary transition-all hover:shadow-[0_0_40px_rgba(0,240,255,0.3)] disabled:opacity-50"
            >
              {status === "loading" ? "Submitting..." : "Request Early Access"}
            </button>
          </form>

          {status === "success" && (
            <p className="mt-6 font-mono text-base text-accent-green">
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          )}
          {status === "error" && (
            <p className="mt-6 font-mono text-base text-accent-red">
              Something went wrong. Try again.
            </p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
