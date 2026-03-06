"use client";

import { COMPLIANCE_FRAMEWORKS } from "@/lib/constants";
import ScrollReveal from "./ui/ScrollReveal";
import { Shield } from "lucide-react";

export default function ComplianceBadges() {
  const doubled = [...COMPLIANCE_FRAMEWORKS, ...COMPLIANCE_FRAMEWORKS];

  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-8">
        <ScrollReveal>
          <p className="mb-3 text-center font-mono text-sm tracking-wider text-accent-cyan md:text-base">
            COMPLIANCE
          </p>
          <h2 className="text-center font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Maps to the frameworks you care about
          </h2>
        </ScrollReveal>
      </div>

      <div className="mt-14 overflow-hidden">
        <div className="animate-marquee flex w-max gap-6">
          {doubled.map((framework, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-border-custom/50 bg-bg-secondary/30 px-8 py-4"
            >
              <Shield className="h-5 w-5 text-accent-cyan/60" />
              <span className="whitespace-nowrap font-mono text-base text-text-secondary">
                {framework}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
