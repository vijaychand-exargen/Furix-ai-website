import { ArticleCard } from "./ArticleCard";
import type { ArticleSummary } from "@/lib/blog";

interface Props {
  articles: ArticleSummary[];
  heading?: string;
}

export function RelatedArticles({ articles, heading = "More from Furix Feed" }: Props) {
  return (
    <section className="relative py-20 md:py-24 border-t border-border-subtle">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-baseline gap-3">
          <span className="h-px w-8 bg-brand-red" />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
            More articles
          </p>
        </div>
        <h2 className="mt-3 text-[32px] sm:text-[40px] font-semibold tracking-[-0.018em] text-fg leading-tight">
          {heading}
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
