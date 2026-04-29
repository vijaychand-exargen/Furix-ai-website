import { cn } from "@/lib/cn";

interface Props {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-[11px]",
  lg: "h-12 w-12 text-[13px]",
} as const;

export function AuthorAvatar({ initials, size = "md", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full",
        "bg-gradient-to-br from-surface-3 to-surface-2",
        "ring-1 ring-border-default",
        "font-mono font-semibold tracking-[0.04em] text-fg",
        SIZES[size],
        className
      )}
    >
      {initials}
    </span>
  );
}
