/**
 * Furix AI design tokens.
 * Source of truth for JS/TS — values must match src/app/globals.css.
 */

export const surface = {
  0: "var(--surface-0)",
  1: "var(--surface-1)",
  2: "var(--surface-2)",
  3: "var(--surface-3)",
  4: "var(--surface-4)",
} as const;

export const border = {
  subtle: "var(--border-subtle)",
  default: "var(--border-default)",
  strong: "var(--border-strong)",
} as const;

export const text = {
  primary: "var(--text-primary)",
  secondary: "var(--text-secondary)",
  muted: "var(--text-muted)",
  disabled: "var(--text-disabled)",
} as const;

export const brand = {
  red: "var(--brand-red)",
  redStrong: "var(--brand-red-strong)",
  redGlow: "var(--brand-red-glow)",
  redBg: "var(--brand-red-bg)",
  silver: "var(--brand-silver)",
  silverBright: "var(--brand-silver-bright)",
} as const;

export const semantic = {
  critical: "var(--critical)",
  warning: "var(--warning)",
  success: "var(--success)",
  info: "var(--info)",
} as const;

export type Severity = "critical" | "high" | "medium" | "low" | "info";

export const severity: Record<Severity, string> = {
  critical: "var(--sev-critical)",
  high: "var(--sev-high)",
  medium: "var(--sev-medium)",
  low: "var(--sev-low)",
  info: "var(--sev-info)",
};

export const motion = {
  ease: "var(--ease-out-expo)",
  easeSpring: "var(--ease-spring)",
  micro: "var(--dur-micro)",
  default: "var(--dur-default)",
  sequenced: "var(--dur-sequenced)",
} as const;

export const radius = {
  xs: "var(--radius-xs)",
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  pill: "var(--radius-pill)",
} as const;
