"use client";

import { PAIN_POINTS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { AlertTriangle } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-2 font-mono text-xs tracking-wider text-accent-amber uppercase">
            THE PROBLEM
          </p>
          <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
            Your security team is drowning
          </h2>
        </ScrollReveal>

        <div className="mt-12 space-y-4">
          {PAIN_POINTS.map((point, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="flex items-start gap-4 rounded-xl border border-border-custom/50 bg-bg-secondary/50 p-5 md:p-6">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent-amber" />
                <p className="text-base text-text-secondary md:text-lg">{point}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
