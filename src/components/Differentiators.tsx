"use client";

import { DIFFERENTIATORS } from "@/lib/constants";
import ScrollReveal from "./ui/ScrollReveal";

export default function Differentiators() {
  return (
    <section id="differentiators" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-8">
        <ScrollReveal>
          <p className="mb-3 font-mono text-sm tracking-wider text-accent-cyan md:text-base">
            WHY FURIX
          </p>
          <h2 className="font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Built different. On purpose.
          </h2>
        </ScrollReveal>

        <div className="mt-14 space-y-6">
          {DIFFERENTIATORS.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="flex flex-col gap-5 rounded-xl border border-border-custom/50 bg-bg-secondary/30 p-8 md:flex-row md:items-center md:gap-10 md:p-10">
                <div className="shrink-0 md:w-48">
                  <span className="font-mono text-3xl font-bold text-accent-cyan md:text-4xl">
                    {item.metric}
                  </span>
                </div>
                <div className="h-px w-full bg-border-custom/50 md:h-16 md:w-px" />
                <p className="text-lg text-text-secondary md:text-xl">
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
