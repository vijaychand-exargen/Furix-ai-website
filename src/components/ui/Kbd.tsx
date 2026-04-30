import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5",
        "rounded-[var(--radius-sm)] border border-border-strong bg-surface-2",
        "font-mono text-[11px] text-fg-muted",
        "shadow-[inset_0_-1px_0_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}
