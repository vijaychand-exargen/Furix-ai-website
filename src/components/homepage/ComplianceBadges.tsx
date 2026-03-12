"use client";

import { COMPLIANCE_FRAMEWORKS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Shield } from "lucide-react";

export default function ComplianceBadges() {
  const doubled = [...COMPLIANCE_FRAMEWORKS, ...COMPLIANCE_FRAMEWORKS];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-2 text-center font-mono text-xs tracking-wider text-accent-cyan uppercase">
            COMPLIANCE
          </p>
          <h2 className="text-center font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
            Maps to the frameworks you care about
          </h2>
        </ScrollReveal>
      </div>

      <div className="mt-12 overflow-hidden">
        <div className="animate-marquee flex w-max gap-5">
          {doubled.map((framework, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-border-custom/50 bg-bg-secondary/30 px-6 py-3"
            >
              <Shield className="h-4 w-4 text-accent-cyan/60" />
              <span className="whitespace-nowrap font-mono text-sm text-text-secondary">
                {framework}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
