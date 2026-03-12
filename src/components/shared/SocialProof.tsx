"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "./SectionHeader";
import type { Testimonial } from "@/lib/types";

interface SocialProofProps {
  badge?: string;
  heading?: string;
  testimonials: Testimonial[];
}

export default function SocialProof({
  badge = "TRUSTED BY SECURITY TEAMS",
  heading = "What our customers say",
  testimonials,
}: SocialProofProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader badge={badge} heading={heading} centered />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="glass rounded-xl p-6 h-full flex flex-col">
                <p className="flex-1 text-base leading-relaxed text-text-secondary italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-border-custom/30 pt-4">
                  <p className="font-display text-sm font-semibold text-text-primary">{t.author}</p>
                  <p className="text-xs text-text-secondary">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
