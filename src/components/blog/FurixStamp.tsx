import Image from "next/image";
import { cn } from "@/lib/cn";

interface Props {
  className?: string;
  size?: "sm" | "md";
}

const SIZES = {
  sm: "h-7",
  md: "h-9",
} as const;

/**
 * Brand stamp: eagle/F mark + FURIX // INTELLIGENCE wordmark.
 * Used across all blog templates so every article reads as a Furix
 * publication at a glance.
 */
export function FurixStamp({ className, size = "md" }: Props) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div className="relative">
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full blur-md opacity-60"
          style={{ background: "rgba(224,40,46,0.55)" }}
        />
        <Image
          src="/furix-logo-2026.jpeg"
          alt="Furix"
          width={80}
          height={80}
          className={cn("w-auto mix-blend-lighten [filter:brightness(1.1)_contrast(1.05)]", SIZES[size])}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg">
          Furi<span className="text-brand-red">x</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-red mt-1">
          / Feed
        </span>
      </div>
    </div>
  );
}
