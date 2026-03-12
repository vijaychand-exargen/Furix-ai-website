"use client";

import { DIFFERENTIATORS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Differentiators() {
  return (
    <section id="differentiators" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-2 font-mono text-xs tracking-wider text-accent-cyan uppercase">
            WHY FURIX
          </p>
          <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
            Built different. On purpose.
          </h2>
        </ScrollReveal>

        <div className="mt-12 space-y-5">
          {DIFFERENTIATORS.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="flex flex-col gap-4 rounded-xl border border-border-custom/50 bg-bg-secondary/30 p-6 md:flex-row md:items-center md:gap-8 md:p-8">
                <div className="shrink-0 md:w-40">
                  <span className="font-mono text-2xl font-bold text-accent-cyan md:text-3xl">
                    {item.metric}
                  </span>
                </div>
                <div className="h-px w-full bg-border-custom/50 md:h-14 md:w-px" />
                <p className="text-base text-text-secondary md:text-lg">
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
