import type { HTMLAttributes, ReactNode, ThHTMLAttributes, TdHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Table({ className, ...rest }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1">
      <table className={cn("w-full text-sm", className)} {...rest} />
    </div>
  );
}

export function THead({ children }: { children: ReactNode }) {
  return (
    <thead className="border-b border-border-subtle bg-surface-2/50">
      {children}
    </thead>
  );
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-border-subtle">{children}</tbody>;
}

export function TR({ children, className, interactive }: { children: ReactNode; className?: string; interactive?: boolean }) {
  return (
    <tr
      className={cn(
        interactive && "transition-colors duration-[var(--dur-micro)] hover:bg-surface-2/60 cursor-pointer",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TH({ children, className, ...rest }: ThHTMLAttributes<HTMLTableCellElement> & { children: ReactNode }) {
  return (
    <th
      className={cn(
        "px-4 py-3 text-left font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle font-normal",
        className
      )}
      {...rest}
    >
      {children}
    </th>
  );
}

export function TD({ children, className, mono, ...rest }: TdHTMLAttributes<HTMLTableCellElement> & { children: ReactNode; mono?: boolean }) {
  return (
    <td className={cn("px-4 py-3 text-fg", mono && "font-mono text-[13px] text-fg-muted tabular", className)} {...rest}>
      {children}
    </td>
  );
}
