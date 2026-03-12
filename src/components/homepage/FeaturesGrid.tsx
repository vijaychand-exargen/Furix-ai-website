"use client";

import { FEATURES } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import {
  Search,
  Brain,
  ClipboardCheck,
  ShieldCheck,
  BarChart3,
  Lock,
  LucideProps,
} from "lucide-react";

const iconMap: Record<string, React.FC<LucideProps>> = {
  Search,
  Brain,
  ClipboardCheck,
  ShieldCheck,
  BarChart3,
  Lock,
};

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="dot-pattern absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-2 font-mono text-xs tracking-wider text-accent-cyan uppercase">
            CAPABILITIES
          </p>
          <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <ScrollReveal key={i} delay={i * 0.1}>
                <GlassCard className="h-full">
                  <Icon className="mb-4 h-6 w-6 text-accent-cyan" />
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
