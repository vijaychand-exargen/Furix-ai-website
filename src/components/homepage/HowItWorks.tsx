"use client";

import { STEPS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-2 font-mono text-xs tracking-wider text-accent-cyan uppercase">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
            Three steps. Five minutes.
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <ScrollReveal key={i} delay={i * 0.2} direction="right">
              <div className="relative">
                {i < STEPS.length - 1 && (
                  <div className="absolute right-0 top-9 hidden h-px w-6 translate-x-full bg-gradient-to-r from-accent-cyan/40 to-transparent md:block" />
                )}

                <div className="glass rounded-xl p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-cyan/10 font-mono text-base font-bold text-accent-cyan">
                    {step.number}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base text-text-secondary">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
