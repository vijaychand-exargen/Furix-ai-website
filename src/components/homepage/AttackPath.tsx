"use client";

import dynamic from "next/dynamic";
import ScrollReveal from "@/components/ui/ScrollReveal";

const KnowledgeGraph = dynamic(() => import("@/components/three/KnowledgeGraph"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center">
      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle animate-pulse">
        loading graph…
      </div>
    </div>
  ),
});

const LEGEND = [
  { label: "Healthy", color: "#C8CCD0" },
  { label: "Active", color: "#7C8CFF" },
  { label: "At risk", color: "#F59E0B" },
  { label: "Protected", color: "#10B981" },
  { label: "Compromised", color: "#FF3D43" },
] as const;

export default function AttackPath() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 75% 50%, rgba(224,40,46,0.10), transparent 65%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.12]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 items-center">
          {/* Copy */}
          <ScrollReveal>
            <div className="flex items-baseline gap-3">
              <span className="h-px w-8 bg-brand-red" />
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
                Knowledge Graph
              </p>
            </div>
            <h2 className="mt-4 text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
              Sees the path<br />
              <span className="text-fg-muted">before they take it.</span>
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-fg-muted max-w-xl">
              Most tools see alerts. Furix sees how they connect. The moment a signal
              moves through your environment, you see where it&apos;s heading — and what
              stands in its way.
            </p>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 max-w-md">
              {LEGEND.map(({ label, color }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{
                      background: color,
                      boxShadow: `0 0 8px ${color}99`,
                    }}
                  />
                  <span className="font-mono text-[12px] text-fg-muted tracking-[0.02em]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-3 gap-px bg-border-subtle rounded-[var(--radius-md)] overflow-hidden max-w-md">
              {[
                ["Detection", "Real-time"],
                ["Coverage", "End-to-end"],
                ["Response", "Autonomous"],
              ].map(([label, value]) => (
                <div key={label} className="bg-surface-1 px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                    {label}
                  </div>
                  <div className="mt-1 font-mono text-[13px] font-medium text-fg">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Graph */}
          <ScrollReveal delay={0.15}>
            <div className="relative aspect-square w-full max-w-[640px] mx-auto rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1/40 overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0 grid-pattern opacity-[0.18]"
              />
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at center, transparent 30%, var(--surface-1) 100%)",
                }}
              />

              <div className="absolute inset-0">
                <KnowledgeGraph />
              </div>

              {/* HUD overlays */}
              <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                <span className="relative inline-flex h-1.5 w-1.5">
                  <span className="absolute inset-0 rounded-full bg-brand-red" />
                  <span className="absolute inset-0 rounded-full bg-brand-red opacity-70 pulse-ring" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  Live · Attack path detected
                </span>
              </div>

              <div className="absolute top-4 right-4 z-10 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                kg.live
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                  Live trace
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-red">
                  CVE-2026-3110 → web-edge-01
                </div>
              </div>

              {/* Corner ticks */}
              {[
                "top-2 left-2",
                "top-2 right-2",
                "bottom-2 left-2",
                "bottom-2 right-2",
              ].map((pos) => (
                <span
                  key={pos}
                  aria-hidden
                  className={`absolute ${pos} h-3 w-3 border-brand-red/60 ${
                    pos.includes("left") ? "border-l" : "border-r"
                  } ${pos.includes("top") ? "border-t" : "border-b"}`}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
