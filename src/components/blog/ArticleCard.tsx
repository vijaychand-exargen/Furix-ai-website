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

export function ArticleCard({ article, variant = "default", className }: Props) {
  const isFeatured = variant === "featured";
  return (
    <Link
      href={`/resources/blogs/${article.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1 transition-all duration-[var(--dur-default)] ease-[var(--ease-out-expo)] hover:border-brand-red/30 hover:bg-surface-2 hover:shadow-[0_0_40px_-10px_rgba(224,40,46,0.25)]",
        className
      )}
    >
      {article.hero?.src && (
        <div className={cn("relative overflow-hidden border-b border-border-subtle", isFeatured ? "aspect-[16/8]" : "aspect-[16/9]")}>
          <Image
            src={article.hero.src}
            alt={article.hero.alt}
            fill
            sizes={isFeatured ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 380px, 100vw"}
            className="object-cover transition-transform duration-[var(--dur-sequenced)] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(10,10,15,0.45) 100%)" }}
          />
          <div className="absolute top-3 left-3">
            <CategoryTag category={article.category} />
          </div>
        </div>
      )}

      <div className={cn("flex-1 p-5 flex flex-col gap-3", isFeatured && "p-7")}>
        <h3
          className={cn(
            "text-fg font-semibold tracking-[-0.012em] leading-[1.25] line-clamp-3",
            isFeatured ? "text-[22px] sm:text-[28px]" : "text-[16px]"
          )}
        >
          {article.title}
        </h3>
        {isFeatured && article.description && (
          <p className="text-[15px] text-fg-muted leading-relaxed line-clamp-2">
            {article.description}
          </p>
        )}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <AuthorAvatar initials={article.author.initials} size="sm" />
            <div className="leading-tight">
              <div className="text-[12px] text-fg">{article.author.name}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.10em] text-fg-subtle mt-0.5">
                {formatDate(article.publishedAt)}
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
            {article.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
