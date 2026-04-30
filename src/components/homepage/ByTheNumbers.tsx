"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

const STATS = [
  {
    value: "5",
    unit: "min",
    label: "From contract to first scan",
    note: "No agents. No software installs.",
  },
  {
    value: "0",
    unit: "",
    label: "Endpoints touched",
    note: "Read-only credentials. That's it.",
  },
  {
    value: "25",
    unit: "+",
    label: "Frameworks mapped",
    note: "CIS · PCI · NIST · ISO · SOC 2",
  },
  {
    value: "24",
    unit: "/7",
    label: "Continuous monitoring",
    note: "Threats don't sleep. Neither does Furix.",
  },
] as const;

export default function ByTheNumbers() {
  return (
    <section className="relative py-24 md:py-32 border-y border-border-subtle bg-surface-1/30 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(224,40,46,0.06), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="relative pl-5 group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1 bottom-1 w-[2px] bg-gradient-to-b from-brand-red via-brand-red to-brand-red/0 group-hover:to-brand-red transition-colors duration-[var(--dur-default)]"
                />
                <div className="font-display text-5xl md:text-[64px] font-semibold tracking-[-0.03em] text-fg tabular leading-none">
                  {s.value}
                  <span className="text-brand-red">{s.unit}</span>
                </div>
                <div className="mt-4 text-sm font-medium text-fg">{s.label}</div>
                <div className="mt-1 text-[13px] text-fg-muted leading-relaxed">
                  {s.note}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
