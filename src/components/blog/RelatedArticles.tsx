import { ArticleCard } from "./ArticleCard";
import type { ArticleSummary } from "@/lib/blog";

interface Props {
  articles: ArticleSummary[];
}

export function RelatedArticles({ articles }: Props) {
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-border-subtle bg-surface-1/30">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8 py-20">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-brand-red" />
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">
            More from Furix Feed
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
