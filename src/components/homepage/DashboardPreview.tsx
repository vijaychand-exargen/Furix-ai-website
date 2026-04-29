"use client";

import {
  Activity,
  AlertTriangle,
  Clock,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  SeverityChip,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from "@/components/ui";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { ReactNode } from "react";

interface StatLiteProps {
  label: string;
  value: string;
  delta: string;
  trend: "good" | "bad" | "neutral";
  icon: ReactNode;
}

function StatLite({ label, value, delta, trend, icon }: StatLiteProps) {
  const trendColor =
    trend === "good"
      ? "text-success"
      : trend === "bad"
      ? "text-critical"
      : "text-fg-subtle";
  return (
    <div className="bg-surface-1 p-5">
      <div className="flex items-start justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
          {label}
        </span>
        <span className="text-fg-subtle">{icon}</span>
      </div>
      <div className="mt-3 text-[28px] font-medium text-fg tracking-[-0.02em] tabular">
        {value}
      </div>
      <div className={`mt-1 font-mono text-[11px] tabular ${trendColor}`}>
        {delta}
      </div>
    </div>
  );
}

const TIMELINE: { t: string; text: string; red?: boolean }[] = [
  { t: "14:32:18", text: "CVE-2026-3110 detected on web-edge-01" },
  { t: "14:32:21", text: "Outbound connection to 10.0.4.118" },
  { t: "14:32:24", text: "Auth attempt on auth-svc-02" },
  { t: "14:32:27", text: "Furix isolated web-edge-01 (auto)", red: true },
];

export default function DashboardPreview() {
  return (
    <section className="relative py-28 md:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.10]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              Triage Console
            </p>
          </div>
          <h2 className="mt-4 max-w-3xl text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.022em] text-fg">
            Built for analysts.<br />
            <span className="text-fg-muted">Not the sales deck.</span>
          </h2>
          <p className="mt-5 max-w-xl text-fg-muted text-[17px] leading-relaxed">
            Every alert lands here with the context to act on it. Severity, exploit
            status, business impact, and remediation — one click away.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="mt-14 rounded-[var(--radius-lg)] border border-border-default bg-surface-1 overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            {/* Window chrome */}
            <div className="border-b border-border-subtle bg-surface-2 px-4 py-2.5 flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 max-w-md mx-auto rounded-md bg-surface-1 border border-border-subtle px-3 py-1 font-mono text-[11px] text-fg-subtle text-center">
                furix.local / triage
              </div>
              <div className="font-mono text-[10px] text-success uppercase tracking-[0.12em] flex items-center gap-1.5">
                <span className="relative inline-flex h-1.5 w-1.5">
                  <span className="absolute inset-0 rounded-full bg-success" />
                  <span className="absolute inset-0 rounded-full bg-success opacity-70 pulse-ring" />
                </span>
                Connected
              </div>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border-subtle">
              <StatLite
                label="Open critical"
                value="3"
                delta="+1 vs 24h"
                trend="bad"
                icon={<AlertTriangle className="h-4 w-4" />}
              />
              <StatLite
                label="Mean time to detect"
                value="2.4 min"
                delta="-23% vs 30d"
                trend="good"
                icon={<Clock className="h-4 w-4" />}
              />
              <StatLite
                label="Assets monitored"
                value="1,847"
                delta="+12 this week"
                trend="good"
                icon={<ShieldCheck className="h-4 w-4" />}
              />
              <StatLite
                label="Pipeline lag"
                value="142 ms"
                delta="p95"
                trend="neutral"
                icon={<Zap className="h-4 w-4" />}
              />
            </div>

            {/* Body: split */}
            <div className="grid lg:grid-cols-[1.6fr_1fr] gap-px bg-border-subtle">
              {/* Alert table */}
              <div className="bg-surface-1 p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-sm font-medium text-fg">Live alerts</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                      last 5m
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md bg-surface-2 border border-border-subtle px-2 py-1 font-mono text-[10px] text-fg-subtle">
                    <Search className="h-3 w-3" />
                    severity:critical OR high
                  </div>
                </div>

                <Table>
                  <THead>
                    <TR>
                      <TH>Asset</TH>
                      <TH>Identifier</TH>
                      <TH>Severity</TH>
                      <TH className="text-right pr-4">Detected</TH>
                    </TR>
                  </THead>
                  <TBody>
                    <TR>
                      <TD>web-edge-01</TD>
                      <TD mono>CVE-2026-3110</TD>
                      <TD>
                        <SeverityChip severity="critical" pulse />
                      </TD>
                      <TD className="text-right pr-4 font-mono text-fg-subtle text-[12px] tabular">
                        4m ago
                      </TD>
                    </TR>
                    <TR>
                      <TD>db-primary</TD>
                      <TD mono>CVE-2025-9981</TD>
                      <TD>
                        <SeverityChip severity="high" />
                      </TD>
                      <TD className="text-right pr-4 font-mono text-fg-subtle text-[12px] tabular">
                        12m ago
                      </TD>
                    </TR>
                    <TR>
                      <TD>auth-svc-02</TD>
                      <TD mono>CVE-2025-7740</TD>
                      <TD>
                        <SeverityChip severity="high" />
                      </TD>
                      <TD className="text-right pr-4 font-mono text-fg-subtle text-[12px] tabular">
                        28m ago
                      </TD>
                    </TR>
                    <TR>
                      <TD>api-gateway</TD>
                      <TD mono>config-drift</TD>
                      <TD>
                        <SeverityChip severity="medium" />
                      </TD>
                      <TD className="text-right pr-4 font-mono text-fg-subtle text-[12px] tabular">
                        1h ago
                      </TD>
                    </TR>
                    <TR>
                      <TD>infra-prod</TD>
                      <TD mono>CIS-3.2.1</TD>
                      <TD>
                        <SeverityChip severity="low" />
                      </TD>
                      <TD className="text-right pr-4 font-mono text-fg-subtle text-[12px] tabular">
                        2h ago
                      </TD>
                    </TR>
                  </TBody>
                </Table>
              </div>

              {/* Investigation panel */}
              <div className="bg-surface-1 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-fg">Active investigation</h3>
                  <SeverityChip severity="critical" pulse label="P0" />
                </div>

                <div className="rounded-md border border-border-subtle bg-surface-2 p-4">
                  <div className="font-mono text-[10px] text-fg-subtle uppercase tracking-[0.12em]">
                    Inv · 0xa3f2
                  </div>
                  <div className="mt-1.5 text-[15px] text-fg font-medium">
                    Lateral movement attempt
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-fg-muted">
                    web-edge-01 → auth-svc-02
                  </div>
                </div>

                <div className="mt-5 relative pl-4">
                  <span
                    aria-hidden
                    className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-border-default"
                  />
                  <div className="space-y-3.5 text-[12px]">
                    {TIMELINE.map((row) => (
                      <div key={row.t} className="flex items-start gap-3 relative">
                        <span
                          aria-hidden
                          className={`absolute -left-4 top-1 h-2 w-2 rounded-full ring-2 ring-surface-1 ${
                            row.red ? "bg-brand-red" : "bg-fg-subtle"
                          }`}
                        />
                        <span className="font-mono text-[10px] text-fg-subtle tabular pt-0.5 shrink-0">
                          {row.t}
                        </span>
                        <span className={row.red ? "text-brand-red font-medium" : "text-fg"}>
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  <button className="rounded-md bg-brand-red text-white text-xs font-medium px-3 py-2 transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_20px_rgba(224,40,46,0.3)]">
                    Acknowledge
                  </button>
                  <button className="rounded-md border border-border-default text-fg-muted text-xs font-medium px-3 py-2 transition-colors duration-[var(--dur-default)] hover:text-fg hover:border-border-strong">
                    View graph
                  </button>
                </div>
              </div>
            </div>

            {/* Footer log strip */}
            <div className="border-t border-border-subtle bg-surface-2/50 px-4 py-2 font-mono text-[10px] text-fg-subtle flex items-center justify-between uppercase tracking-[0.12em]">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <Activity className="h-3 w-3" />5 alerts
                </span>
                <span className="opacity-60">·</span>
                <span>1 P0</span>
                <span className="opacity-60">·</span>
                <span>2 P1</span>
                <span className="opacity-60">·</span>
                <span>2 P2</span>
              </span>
              <span>autorefresh 8s</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
