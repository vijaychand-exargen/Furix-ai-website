"use client";

import { PAIN_POINTS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ProblemSection() {
  return (
    <section className="relative py-28 md:py-36 border-t border-border-subtle overflow-hidden">
      {/* Subtle red ambient glow behind cards */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 72%, rgba(224,40,46,0.22), rgba(224,40,46,0.06) 50%, transparent 75%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-warning" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-warning">
              The problem
            </p>
          </div>
          <h2 className="mt-4 max-w-3xl text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Your security team<br />
            <span className="text-fg-muted">is drowning.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-px bg-border-subtle rounded-[var(--radius-lg)] overflow-hidden md:grid-cols-3">
          {PAIN_POINTS.map((point, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="h-full bg-surface-1 p-8 md:p-10">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-warning">
                  Pain · {String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-6 text-[17px] md:text-lg leading-relaxed text-fg">
                  {point}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
