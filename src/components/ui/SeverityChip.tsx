import { cn } from "@/lib/cn";
import type { Severity } from "@/lib/tokens";

interface SeverityChipProps {
  severity: Severity;
  label?: string;
  pulse?: boolean;
  className?: string;
}

const severityStyles: Record<Severity, { dot: string; bg: string; text: string; ring: string }> = {
  critical: {
    dot: "bg-sev-critical",
    bg: "bg-sev-critical/10",
    text: "text-sev-critical",
    ring: "ring-sev-critical/30",
  },
  high: {
    dot: "bg-sev-high",
    bg: "bg-sev-high/10",
    text: "text-sev-high",
    ring: "ring-sev-high/30",
  },
  medium: {
    dot: "bg-sev-medium",
    bg: "bg-sev-medium/10",
    text: "text-sev-medium",
    ring: "ring-sev-medium/30",
  },
  low: {
    dot: "bg-sev-low",
    bg: "bg-sev-low/10",
    text: "text-sev-low",
    ring: "ring-sev-low/30",
  },
  info: {
    dot: "bg-sev-info",
    bg: "bg-sev-info/10",
    text: "text-sev-info",
    ring: "ring-sev-info/30",
  },
};

export function SeverityChip({ severity, label, pulse = false, className }: SeverityChipProps) {
  const s = severityStyles[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-2.5 py-1",
        "font-mono text-[11px] uppercase tracking-[0.08em]",
        "ring-1 ring-inset",
        s.bg,
        s.text,
        s.ring,
        className
      )}
    >
      <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
        <span className={cn("absolute inset-0 rounded-full", s.dot)} />
        {pulse && <span className={cn("absolute inset-0 rounded-full opacity-70", s.dot, "pulse-ring")} />}
      </span>
      {label ?? severity}
    </span>
  );
}
