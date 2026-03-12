"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "./SectionHeader";
import {
  Shield, Search, Brain, ClipboardCheck, ShieldCheck, BarChart3,
  Lock, Zap, Eye, Target, Layers, Settings, AlertTriangle,
  TrendingUp, Globe, Server, Cloud, Users, FileCheck, Activity,
  type LucideProps,
} from "lucide-react";
import type { Feature } from "@/lib/types";

const iconMap: Record<string, React.FC<LucideProps>> = {
  Shield, Search, Brain, ClipboardCheck, ShieldCheck, BarChart3,
  Lock, Zap, Eye, Target, Layers, Settings, AlertTriangle,
  TrendingUp, Globe, Server, Cloud, Users, FileCheck, Activity,
};

interface BenefitsGridProps {
  badge: string;
  heading: string;
  description?: string;
  benefits: Feature[];
  columns?: 2 | 3;
}

export default function BenefitsGrid({
  badge,
  heading,
  description,
  benefits,
  columns = 3,
}: BenefitsGridProps) {
  const gridCols = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="relative py-20 md:py-28">
      <div className="dot-pattern absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader badge={badge} heading={heading} description={description} />

        <div className={`mt-12 grid gap-5 ${gridCols}`}>
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.icon] || Shield;
            return (
              <ScrollReveal key={i} delay={i * 0.08}>
                <GlassCard className="h-full">
                  <Icon className="mb-4 h-6 w-6 text-accent-cyan" />
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {benefit.description}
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
