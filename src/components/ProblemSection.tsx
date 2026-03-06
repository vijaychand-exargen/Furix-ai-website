"use client";

import { PAIN_POINTS } from "@/lib/constants";
import ScrollReveal from "./ui/ScrollReveal";
import { AlertTriangle } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-8">
        <ScrollReveal>
          <p className="mb-3 font-mono text-sm tracking-wider text-accent-amber md:text-base">
            THE PROBLEM
          </p>
          <h2 className="font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Your security team is drowning
          </h2>
        </ScrollReveal>

        <div className="mt-14 space-y-5">
          {PAIN_POINTS.map((point, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="flex items-start gap-5 rounded-xl border border-border-custom/50 bg-bg-secondary/50 p-6 md:p-8">
                <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-accent-amber" />
                <p className="text-lg text-text-secondary md:text-xl">{point}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
