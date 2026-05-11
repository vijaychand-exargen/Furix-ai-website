import Link from "next/link";
import Image from "next/image";
import { CategoryTag } from "./CategoryTag";
import { AuthorAvatar } from "./AuthorAvatar";
import { formatDate } from "@/lib/blog";
import type { ArticleSummary } from "@/lib/blog";
import { cn } from "@/lib/cn";

interface Props {
  article: ArticleSummary;
  variant?: "default" | "featured";
  className?: string;
}

export function ArticleCard({ article, className }: Props) {
  return (
    <Link
      href={`/resources/blogs/${article.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-1",
        "transition-all duration-300 ease-out",
        "hover:border-brand-red/30 hover:bg-surface-2 hover:shadow-[0_8px_40px_-12px_rgba(224,40,46,0.22)]",
        className
      )}
    >
      {/* ── Hero image ── */}
      {article.hero?.src && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border-subtle">
          <Image
            src={article.hero.src}
            alt={article.hero.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          {/* Subtle bottom gradient for category tag legibility */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, transparent 50%, rgba(8,8,12,0.55) 100%)",
            }}
          />
          {/* Category badge */}
          <div className="absolute bottom-3 left-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/50 px-2.5 py-1 backdrop-blur-sm">
              <CategoryTag category={article.category} />
            </span>
          </div>
        </div>
      )}

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {/* Intel code (optional) */}
        {article.intelCode && (
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
            {article.intelCode}
          </p>
        )}

        {/* Title */}
        <h3 className="text-[16px] font-semibold leading-[1.35] tracking-[-0.01em] text-fg line-clamp-3 group-hover:text-fg transition-colors">
          {article.title}
        </h3>

        {/* Description */}
        {article.description && (
          <p className="text-[13px] leading-relaxed text-fg-muted line-clamp-3">
            {article.description}
          </p>
        )}

        {/* ── Footer ── */}
        <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-4">
          <div className="flex items-center gap-2.5">
            <AuthorAvatar initials={article.author.initials} size="sm" />
            <div className="leading-tight">
              <div className="text-[12px] font-medium text-fg">{article.author.name}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.10em] text-fg-subtle mt-0.5">
                {formatDate(article.publishedAt)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="opacity-60">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M6 3.5V6.5L7.5 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {article.readTime}
          </div>
        </div>
      </div>
    </Link>
  );
}
