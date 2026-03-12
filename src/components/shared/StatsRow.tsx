"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Stat } from "@/lib/types";

interface StatsRowProps {
  stats: Stat[];
}

export default function StatsRow({ stats }: StatsRowProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className={`grid gap-8 ${stats.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`text-center ${
                    i < stats.length - 1
                      ? "border-b border-border-custom/30 pb-8 md:border-b-0 md:border-r md:pb-0"
                      : ""
                  }`}
                >
                  <div className="font-mono text-3xl font-bold text-accent-cyan md:text-4xl">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
