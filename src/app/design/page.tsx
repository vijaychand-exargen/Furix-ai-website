import type { Metadata } from "next";
import { Activity, ChevronRight, Lock, Search, Shield, Zap } from "lucide-react";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  Kbd,
  SeverityChip,
  StatCard,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Furix AI — Design System",
  robots: { index: false, follow: false },
};

const swatches = [
  { group: "Surface", items: [
    ["surface-0", "#0A0A0F", "page bg"],
    ["surface-1", "#11111A", "card"],
    ["surface-2", "#16161F", "elevated"],
    ["surface-3", "#1E1E2A", "popover"],
    ["surface-4", "#25252F", "hover-elevated"],
  ]},
  { group: "Brand", items: [
    ["brand-red", "#E0282E", "primary action / brand"],
    ["brand-red-strong", "#FF3D43", "hover state"],
    ["brand-silver", "#C8CCD0", "logo wordmark"],
    ["brand-silver-bright", "#E8EAEC", "highlight"],
  ]},
  { group: "Semantic", items: [
    ["critical", "#E0282E", "errors, breaches"],
    ["warning", "#F59E0B", "drift, advisories"],
    ["success", "#10B981", "verified, healthy"],
    ["info", "#7C8CFF", "intelligence, AI"],
  ]},
  { group: "Severity", items: [
    ["sev-critical", "#FF3D43", "CRITICAL"],
    ["sev-high", "#F59E0B", "HIGH"],
    ["sev-medium", "#FFD43B", "MEDIUM"],
    ["sev-low", "#6EE7B7", "LOW"],
    ["sev-info", "#7C8CFF", "INFO"],
  ]},
] as const;

const typeSamples = [
  { class: "text-[64px] leading-[1.05] tracking-[-0.025em] font-semibold", label: "Display / 64", body: "Sees relationships, not events." },
  { class: "text-[40px] leading-[1.15] tracking-[-0.02em] font-semibold", label: "H1 / 40", body: "Sees relationships, not events." },
  { class: "text-[32px] leading-[1.2] tracking-[-0.015em] font-semibold", label: "H2 / 32", body: "Knowledge graph attack-path analysis." },
  { class: "text-[24px] leading-[1.3] tracking-[-0.01em] font-medium", label: "H3 / 24", body: "Reduce mean-time-to-detect by 80%." },
  { class: "text-[18px] leading-[1.55] text-fg-muted", label: "Body L / 18", body: "Furix runs entirely on-prem. Your security data never leaves your network." },
  { class: "text-[16px] leading-[1.55] text-fg-muted", label: "Body / 16", body: "An AI security analyst that reads your firewall logs, scans your servers, and flags risk in plain English." },
  { class: "text-[14px] leading-[1.5] text-fg-muted", label: "Body S / 14", body: "Shipped as a 1U rack appliance. Power on, attach, walk away." },
  { class: "font-mono text-[13px] text-fg-muted tabular", label: "Mono / 13", body: "192.168.1.42:22 • CVE-2026-3110 • af83…d2c1" },
];

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-surface-0 text-fg">
      <header className="border-b border-border-subtle">
        <div className="mx-auto max-w-6xl px-8 py-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">Furix AI / Design System / v1</p>
          <h1 className="mt-3 text-[48px] font-semibold tracking-[-0.02em]">Surfaces of an AI security platform.</h1>
          <p className="mt-4 max-w-2xl text-[17px] text-fg-muted leading-relaxed">
            Production tokens, type, and primitives. Every surface in the product is built from this system. Fork, extend, but don&apos;t fragment.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#colors" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">colors</a>
            <a href="#type" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">type</a>
            <a href="#buttons" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">buttons</a>
            <a href="#cards" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">cards</a>
            <a href="#stats" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">stats</a>
            <a href="#severity" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">severity</a>
            <a href="#tables" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">tables</a>
            <a href="#code" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">code</a>
            <a href="#motion" className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full border border-border-default px-3 py-1.5 text-fg-muted hover:text-fg hover:border-border-strong transition-colors">motion</a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-8 py-16 space-y-24">
        {/* COLORS */}
        <Section id="colors" title="Color" subtitle="Anchored on the logo. Indigo (not cyan) for info to keep the palette distinctive.">
          <div className="space-y-10">
            {swatches.map((g) => (
              <div key={g.group}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle mb-3">{g.group}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {g.items.map(([token, hex, note]) => (
                    <div key={token} className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1 overflow-hidden">
                      <div className="h-20" style={{ background: hex }} />
                      <div className="p-3">
                        <div className="font-mono text-[12px] text-fg">{token}</div>
                        <div className="font-mono text-[11px] text-fg-subtle tabular">{hex}</div>
                        <div className="text-[11px] text-fg-muted mt-0.5">{note}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* TYPE */}
        <Section id="type" title="Typography" subtitle="Geist Sans for everything UI. JetBrains Mono for technical density.">
          <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1 divide-y divide-border-subtle">
            {typeSamples.map((t) => (
              <div key={t.label} className="grid grid-cols-[140px_1fr] gap-6 p-6 items-baseline">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">{t.label}</div>
                <div className={t.class}>{t.body}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* BUTTONS */}
        <Section id="buttons" title="Buttons" subtitle="Five variants. Three sizes. One focus ring (red, 2px, offset).">
          <div className="space-y-8">
            <Row label="primary">
              <Button size="sm">Run scan</Button>
              <Button>Run scan</Button>
              <Button size="lg" iconRight={<ChevronRight className="h-4 w-4" />}>Start free trial</Button>
            </Row>
            <Row label="secondary">
              <Button variant="secondary" size="sm">Cancel</Button>
              <Button variant="secondary">Cancel</Button>
              <Button variant="secondary" size="lg" iconLeft={<Search className="h-4 w-4" />}>Search assets</Button>
            </Row>
            <Row label="outline / ghost / destructive">
              <Button variant="outline">Documentation</Button>
              <Button variant="ghost">Skip</Button>
              <Button variant="destructive">Delete appliance</Button>
            </Row>
            <Row label="states">
              <Button disabled>Disabled</Button>
              <Button variant="secondary" disabled>Disabled</Button>
            </Row>
          </div>
        </Section>

        {/* CARDS */}
        <Section id="cards" title="Cards" subtitle="Three variants: flat, elevated, interactive. Compose with CardHeader / CardTitle / CardDescription.">
          <div className="grid gap-4 md:grid-cols-3">
            <Card variant="flat">
              <CardHeader>
                <div>
                  <CardTitle>Knowledge graph</CardTitle>
                  <CardDescription>Two-world ontology over PostgreSQL + AGE.</CardDescription>
                </div>
                <Shield className="h-5 w-5 text-fg-subtle" />
              </CardHeader>
              <p className="text-sm text-fg-muted">
                Models the relationship between every asset, identity, vulnerability, and control on your network.
              </p>
            </Card>
            <Card variant="elevated">
              <CardHeader>
                <div>
                  <CardTitle>Instinct layer</CardTitle>
                  <CardDescription>90% deterministic, 10% Claude.</CardDescription>
                </div>
                <Zap className="h-5 w-5 text-fg-subtle" />
              </CardHeader>
              <p className="text-sm text-fg-muted">
                Predictable rules handle the obvious. AI is reserved for the truly ambiguous — keeping monthly cost under $5.
              </p>
            </Card>
            <Card variant="interactive">
              <CardHeader>
                <div>
                  <CardTitle>Self-healing supervisor</CardTitle>
                  <CardDescription>YAML rule engine, 8 recovery chains.</CardDescription>
                </div>
                <Activity className="h-5 w-5 text-fg-subtle" />
              </CardHeader>
              <p className="text-sm text-fg-muted">
                Each container declares its own healthcheck. The supervisor restarts in dependency order with cascade recovery.
              </p>
            </Card>
          </div>
        </Section>

        {/* STATS */}
        <Section id="stats" title="Stat cards" subtitle="Tabular numerals, mono labels. Use deltas with restraint.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Mean time to detect" value="2.4" unit="min" delta={{ value: 23, direction: "down", positive: true }} hint="vs. last 30d" icon={<Activity className="h-4 w-4" />} />
            <StatCard label="Assets monitored" value="1,847" delta={{ value: 12, direction: "up", positive: true }} hint="across 4 sites" icon={<Shield className="h-4 w-4" />} />
            <StatCard label="Open critical" value="3" hint="last seen 4m ago" icon={<Lock className="h-4 w-4" />} />
            <StatCard label="Pipeline lag" value="142" unit="ms" delta={{ value: 8, direction: "up", positive: false }} hint="p95" icon={<Zap className="h-4 w-4" />} />
          </div>
        </Section>

        {/* SEVERITY */}
        <Section id="severity" title="Severity & status" subtitle="Five levels. Mono case. Pulse only on Critical.">
          <div className="flex flex-wrap gap-3">
            <SeverityChip severity="critical" pulse />
            <SeverityChip severity="high" />
            <SeverityChip severity="medium" />
            <SeverityChip severity="low" />
            <SeverityChip severity="info" />
            <SeverityChip severity="critical" label="0d exploit" pulse />
          </div>
        </Section>

        {/* TABLE */}
        <Section id="tables" title="Tables" subtitle="The most-used surface in the product. Compact density, mono columns for IDs/IPs.">
          <Table>
            <THead>
              <TR>
                <TH>Asset</TH>
                <TH>Address</TH>
                <TH>CVE</TH>
                <TH>Severity</TH>
                <TH className="text-right pr-4">Last seen</TH>
              </TR>
            </THead>
            <TBody>
              <TR interactive>
                <TD>web-edge-01</TD>
                <TD mono>192.168.4.21</TD>
                <TD mono>CVE-2026-3110</TD>
                <TD><SeverityChip severity="critical" pulse /></TD>
                <TD className="text-right pr-4 font-mono text-fg-subtle text-[13px] tabular">4m ago</TD>
              </TR>
              <TR interactive>
                <TD>db-primary</TD>
                <TD mono>10.0.12.5</TD>
                <TD mono>CVE-2025-9981</TD>
                <TD><SeverityChip severity="high" /></TD>
                <TD className="text-right pr-4 font-mono text-fg-subtle text-[13px] tabular">12m ago</TD>
              </TR>
              <TR interactive>
                <TD>auth-svc-02</TD>
                <TD mono>10.0.4.118</TD>
                <TD mono>CVE-2025-7740</TD>
                <TD><SeverityChip severity="medium" /></TD>
                <TD className="text-right pr-4 font-mono text-fg-subtle text-[13px] tabular">1h ago</TD>
              </TR>
              <TR interactive>
                <TD>backup-vault</TD>
                <TD mono>10.0.99.2</TD>
                <TD mono>—</TD>
                <TD><SeverityChip severity="low" /></TD>
                <TD className="text-right pr-4 font-mono text-fg-subtle text-[13px] tabular">3h ago</TD>
              </TR>
            </TBody>
          </Table>
        </Section>

        {/* CODE */}
        <Section id="code" title="Code & data blocks" subtitle="For docs, integrations, log lines. Copy is one click away.">
          <div className="grid gap-4 md:grid-cols-2">
            <CodeBlock
              filename="docker-compose.yml"
              language="yaml"
              code={`services:
  furix-gateway:
    image: furix/gateway:2.0
    ports: ["443:443"]
    environment:
      TLS_CERT: /run/secrets/tls
    restart: unless-stopped`}
            />
            <CodeBlock
              filename="alert.json"
              language="json"
              showLineNumbers
              code={`{
  "id": "alrt_2c81e9",
  "severity": "critical",
  "asset": "web-edge-01",
  "cve": "CVE-2026-3110",
  "score": 9.8,
  "kg_paths": 3
}`}
            />
          </div>
        </Section>

        {/* MOTION */}
        <Section id="motion" title="Motion" subtitle="Subtle. Purposeful. One easing. Three durations.">
          <Card variant="flat" padding="lg">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">--dur-micro</div>
                <div className="text-2xl font-medium tabular mt-1">120ms</div>
                <p className="text-sm text-fg-muted mt-2">Button press, chip toggle, focus ring.</p>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">--dur-default</div>
                <div className="text-2xl font-medium tabular mt-1">200ms</div>
                <p className="text-sm text-fg-muted mt-2">Hover, color shifts, card lift.</p>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">--dur-sequenced</div>
                <div className="text-2xl font-medium tabular mt-1">320ms</div>
                <p className="text-sm text-fg-muted mt-2">Panels, page transitions, mega menu.</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-border-subtle">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">easing</div>
              <div className="font-mono text-[13px] text-fg mt-1">cubic-bezier(0.16, 1, 0.3, 1) <span className="text-fg-subtle">— expo-out</span></div>
            </div>
          </Card>
        </Section>

        {/* KEYBOARD */}
        <Section id="keyboard" title="Keyboard" subtitle="Enterprise users live in shortcuts. Treat them as primary UI.">
          <div className="flex flex-wrap items-center gap-3 text-sm text-fg-muted">
            <span>Search</span><Kbd>⌘</Kbd><Kbd>K</Kbd>
            <span className="ml-6">Toggle theme</span><Kbd>⌘</Kbd><Kbd>⇧</Kbd><Kbd>L</Kbd>
            <span className="ml-6">Triage queue</span><Kbd>G</Kbd><Kbd>T</Kbd>
            <span className="ml-6">Acknowledge</span><Kbd>A</Kbd>
          </div>
        </Section>

        {/* IMPORT */}
        <Section id="import" title="Importing" subtitle="One barrel. Tree-shakable.">
          <CodeBlock
            language="ts"
            filename="src/example.tsx"
            code={`import {
  Button,
  Card, CardHeader, CardTitle, CardDescription,
  StatCard,
  SeverityChip,
  Table, THead, TBody, TR, TH, TD,
  CodeBlock,
  Kbd,
} from "@/components/ui";

import { brand, severity, motion } from "@/lib/tokens";`}
          />
        </Section>
      </div>

      <footer className="border-t border-border-subtle mt-24">
        <div className="mx-auto max-w-6xl px-8 py-8 flex items-center justify-between text-xs text-fg-subtle">
          <span className="font-mono">Furix AI / Design System / v1.0.0</span>
          <span className="font-mono">{new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-12">
      <div className="mb-8">
        <h2 className="text-[28px] font-semibold tracking-[-0.015em]">{title}</h2>
        {subtitle && <p className="mt-2 text-fg-muted text-[15px] max-w-2xl">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-6 items-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">{label}</div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
