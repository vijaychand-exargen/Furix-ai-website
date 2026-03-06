"use client";

import { FEATURES } from "@/lib/constants";
import ScrollReveal from "./ui/ScrollReveal";
import GlassCard from "./ui/GlassCard";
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
    <section id="features" className="relative py-28 md:py-36">
      <div className="dot-pattern absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-8">
        <ScrollReveal>
          <p className="mb-3 font-mono text-sm tracking-wider text-accent-cyan md:text-base">
            CAPABILITIES
          </p>
          <h2 className="font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <ScrollReveal key={i} delay={i * 0.1}>
                <GlassCard className="h-full p-8">
                  <Icon className="mb-5 h-8 w-8 text-accent-cyan" />
                  <h3 className="font-display text-xl font-semibold text-text-primary md:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-text-secondary md:text-lg">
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
