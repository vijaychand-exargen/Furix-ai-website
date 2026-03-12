"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "./SectionHeader";
import type { ProcessStep } from "@/lib/types";

interface ProcessStepsProps {
  badge: string;
  heading: string;
  steps: ProcessStep[];
}

export default function ProcessSteps({ badge, heading, steps }: ProcessStepsProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader badge={badge} heading={heading} />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 0.2} direction="right">
              <div className="relative">
                {i < steps.length - 1 && (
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
