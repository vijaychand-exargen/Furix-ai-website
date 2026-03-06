"use client";

import { STEPS } from "@/lib/constants";
import ScrollReveal from "./ui/ScrollReveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-8">
        <ScrollReveal>
          <p className="mb-3 font-mono text-sm tracking-wider text-accent-cyan md:text-base">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Three steps. Five minutes.
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <ScrollReveal key={i} delay={i * 0.2} direction="right">
              <div className="relative">
                {i < STEPS.length - 1 && (
                  <div className="absolute right-0 top-10 hidden h-px w-8 translate-x-full bg-gradient-to-r from-accent-cyan/40 to-transparent md:block" />
                )}

                <div className="glass rounded-xl p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-cyan/10 font-mono text-xl font-bold text-accent-cyan">
                    {step.number}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-lg text-text-secondary">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
