"use client";

import { COMPLIANCE_FRAMEWORKS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Shield } from "lucide-react";

export default function ComplianceBadges() {
  const doubled = [...COMPLIANCE_FRAMEWORKS, ...COMPLIANCE_FRAMEWORKS];

  return (
    <section className="relative py-24 md:py-28 border-y border-border-subtle bg-surface-1/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
            Maps to the frameworks you care about
          </p>
        </ScrollReveal>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-3">
          {doubled.map((framework, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded-full border border-border-default bg-surface-2/60 px-5 py-2"
            >
              <Shield className="h-3.5 w-3.5 text-fg-subtle" strokeWidth={1.5} />
              <span className="whitespace-nowrap font-mono text-[12px] tracking-[0.04em] text-fg-muted">
                {framework}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
