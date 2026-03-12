"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import Badge from "@/components/ui/Badge";
import { CheckCircle2 } from "lucide-react";
import type { FeatureShowcaseItem } from "@/lib/types";

interface FeatureShowcaseProps {
  items: FeatureShowcaseItem[];
}

export default function FeatureShowcase({ items }: FeatureShowcaseProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="space-y-20 md:space-y-28">
          {items.map((item, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <ScrollReveal key={i}>
                <div
                  className={`flex flex-col gap-10 md:items-center lg:flex-row lg:gap-16 ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Visual placeholder */}
                  <div className="flex-1">
                    <div className="glass rounded-2xl p-8 md:p-12">
                      <div className="grid-pattern rounded-xl bg-bg-secondary/50 p-8">
                        <div className="flex items-center justify-center">
                          <div className="h-40 w-full rounded-lg border border-accent-cyan/10 bg-gradient-to-br from-accent-cyan/5 to-transparent md:h-56" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex-1">
                    <Badge>{item.badge}</Badge>
                    <h3 className="mt-4 font-display text-2xl font-bold text-text-primary md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {item.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                          <span className="text-sm text-text-secondary">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
