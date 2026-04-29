import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: { value: number; direction: "up" | "down"; positive?: boolean };
  icon?: ReactNode;
  hint?: string;
  className?: string;
}

export function StatCard({ label, value, unit, delta, icon, hint, className }: StatCardProps) {
  const deltaColor = delta
    ? delta.positive ?? delta.direction === "up"
      ? "text-success"
      : "text-critical"
    : "";

  return (
    <div
      className={cn(
        "group relative rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1 p-5",
        "transition-[border-color,background] duration-[var(--dur-default)] ease-[var(--ease-out-expo)]",
        "hover:border-border-strong hover:bg-surface-2",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
          {label}
        </div>
        {icon && <div className="text-fg-subtle">{icon}</div>}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-medium tracking-[-0.02em] text-fg tabular">{value}</span>
        {unit && <span className="text-sm text-fg-muted tabular">{unit}</span>}
      </div>
      {(delta || hint) && (
        <div className="mt-2 flex items-center gap-2 text-xs">
          {delta && (
            <span className={cn("font-mono tabular", deltaColor)}>
              {delta.direction === "up" ? "↑" : "↓"} {Math.abs(delta.value)}%
            </span>
          )}
          {hint && <span className="text-fg-subtle">{hint}</span>}
        </div>
      )}
    </div>
  );
}
