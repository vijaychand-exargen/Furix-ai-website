"use client";

import { DIFFERENTIATORS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Differentiators() {
  return (
    <section id="differentiators" className="relative py-28 md:py-36 overflow-hidden">
      {/* Subtle red ambient glow behind cards */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 65%, rgba(224,40,46,0.20), rgba(224,40,46,0.05) 50%, transparent 75%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              Why Furix
            </p>
          </div>
          <h2 className="mt-4 max-w-3xl text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Built different.<br />
            <span className="text-fg-muted">On purpose.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 space-y-px bg-border-subtle rounded-[var(--radius-lg)] overflow-hidden">
          {DIFFERENTIATORS.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="grid gap-8 bg-surface-1 p-8 md:p-10 md:grid-cols-[260px_1fr] md:items-center transition-colors duration-[var(--dur-default)] hover:bg-surface-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                    {String(i + 1).padStart(2, "0")} / {String(DIFFERENTIATORS.length).padStart(2, "0")}
                  </span>
                  <div className="mt-3 font-mono text-3xl md:text-4xl font-medium tracking-[-0.02em] text-brand-red tabular">
                    {item.metric}
                  </div>
                </div>
                <p className="text-[17px] md:text-lg leading-relaxed text-fg-muted">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
