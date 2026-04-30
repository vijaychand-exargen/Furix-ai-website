import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "flat" | "elevated" | "interactive";
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles = {
  flat: "bg-surface-1 border border-border-subtle",
  elevated: "bg-surface-2 border border-border-default shadow-[var(--shadow-2)]",
  interactive:
    "bg-surface-1 border border-border-subtle transition-[background,border-color,box-shadow] duration-[var(--dur-default)] ease-[var(--ease-out-expo)] hover:bg-surface-2 hover:border-border-strong hover:shadow-[var(--shadow-2)] cursor-pointer",
} as const;

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
} as const;

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "flat", padding = "md", className, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn("rounded-[var(--radius-lg)]", variantStyles[variant], paddingStyles[padding], className)}
      {...rest}
    >
      {children}
    </div>
  );
});

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-4", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-base font-medium text-fg tracking-[-0.01em]", className)}>{children}</h3>
  );
}

export function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm text-fg-muted mt-1", className)}>{children}</p>;
}
