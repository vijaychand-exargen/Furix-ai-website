"use client";

import { FEATURES } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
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

// Tasteful color rotation — keeps the grid alive without leaning on red
const accentColors = [
  "text-brand-red",
  "text-info",
  "text-success",
  "text-brand-red",
  "text-info",
  "text-success",
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="dot-pattern absolute inset-0 opacity-[0.18]" />
      {/* Subtle red ambient glow behind cards */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 70%, rgba(224,40,46,0.22), rgba(224,40,46,0.05) 55%, transparent 78%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              Capabilities
            </p>
          </div>
          <h2 className="mt-4 max-w-3xl text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Everything you need.<br />
            <span className="text-fg-muted">Nothing you don&apos;t.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-px bg-border-subtle rounded-[var(--radius-lg)] overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="group relative h-full bg-surface-1 p-8 transition-colors duration-[var(--dur-default)] hover:bg-surface-2">
                  <div className="flex items-start justify-between">
                    <Icon className={`h-6 w-6 ${accentColors[i] ?? "text-fg"}`} strokeWidth={1.6} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-medium tracking-[-0.01em] text-fg">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
