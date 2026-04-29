import { AlertTriangle, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/cn";

interface Props {
  tone: "info" | "warning" | "critical";
  title?: string;
  text: string;
}

const TONE = {
  info: {
    icon: Info,
    border: "border-info/30",
    bg: "bg-info/5",
    text: "text-info",
    barBg: "bg-info",
  },
  warning: {
    icon: AlertTriangle,
    border: "border-warning/30",
    bg: "bg-warning/5",
    text: "text-warning",
    barBg: "bg-warning",
  },
  critical: {
    icon: ShieldAlert,
    border: "border-brand-red/40",
    bg: "bg-brand-red/8",
    text: "text-brand-red",
    barBg: "bg-brand-red",
  },
} as const;

export function Callout({ tone, title, text }: Props) {
  const t = TONE[tone];
  const Icon = t.icon;
  return (
    <aside
      className={cn(
        "my-8 relative overflow-hidden rounded-[var(--radius-md)] border p-5 pl-6",
        t.border,
        t.bg
      )}
    >
      <span aria-hidden className={cn("absolute left-0 top-0 bottom-0 w-1", t.barBg)} />
      <div className="flex items-start gap-3">
        <Icon className={cn("h-5 w-5 mt-0.5 shrink-0", t.text)} strokeWidth={1.8} />
        <div>
          {title && (
            <div className={cn("font-mono text-[10px] uppercase tracking-[0.14em] mb-1", t.text)}>
              {title}
            </div>
          )}
          <p className="text-[15px] leading-relaxed text-fg">{text}</p>
        </div>
      </div>
    </aside>
  );
}
