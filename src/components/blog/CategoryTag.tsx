import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Category } from "@/lib/blog";

const TONE: Record<Category, string> = {
  "Security Intelligence": "text-brand-red",
  "Threat Intel": "text-brand-red",
  "Detection Engineering": "text-info",
  "Vulnerability Research": "text-warning",
  "AI Security": "text-info",
  "Cloud Security": "text-success",
  "Nation-State": "text-brand-red",
  Compliance: "text-success",
};

interface Props {
  category: Category;
  className?: string;
  asLink?: boolean;
}

export function CategoryTag({ category, className, asLink = false }: Props) {
  const tone = TONE[category] ?? "text-fg-muted";
  const inner = (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]",
        tone,
        className
      )}
    >
      <span className="h-1 w-1 rounded-full bg-current opacity-80" />
      {category}
    </span>
  );

  if (!asLink) return inner;
  return (
    <Link href={`/resources/blogs?category=${encodeURIComponent(category)}`} className="hover:opacity-80 transition-opacity">
      {inner}
    </Link>
  );
}
