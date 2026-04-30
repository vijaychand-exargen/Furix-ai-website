"use client";

import { STEPS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Plug, Cpu, ShieldCheck } from "lucide-react";

const ICONS = [Plug, Cpu, ShieldCheck];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 md:py-36 overflow-hidden">
      {/* Subtle red ambient glow behind cards */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 70%, rgba(224,40,46,0.22), rgba(224,40,46,0.06) 50%, transparent 75%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              How it works
            </p>
          </div>
          <h2 className="mt-4 max-w-3xl text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Three steps. Five minutes.
          </h2>
          <p className="mt-5 max-w-xl text-fg-muted text-[17px] leading-relaxed">
            From signed contract to first scan — faster than your last security tool&apos;s onboarding email.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-px bg-border-subtle rounded-[var(--radius-lg)] overflow-hidden md:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = ICONS[i] ?? Plug;
            return (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="group relative h-full bg-surface-1 p-8 md:p-10 transition-colors duration-[var(--dur-default)] hover:bg-surface-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                      Step {step.number} / 3
                    </span>
                    <Icon className="h-5 w-5 text-fg-subtle transition-colors duration-[var(--dur-default)] group-hover:text-brand-red" />
                  </div>

                  <div className="mt-10 flex items-baseline gap-3">
                    <span className="font-mono text-[56px] font-light leading-none tracking-[-0.04em] text-brand-red tabular">
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-medium tracking-[-0.01em] text-fg">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-6 text-[15px] leading-relaxed text-fg-muted">
                    {step.description}
                  </p>

                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 h-px w-12 bg-gradient-to-r from-brand-red/0 via-brand-red/60 to-brand-red/0"
                    />
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
