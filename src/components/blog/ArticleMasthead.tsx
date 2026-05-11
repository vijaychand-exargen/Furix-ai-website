import Link from "next/link";
import { CategoryTag } from "./CategoryTag";
import type { Article } from "@/lib/blog";

interface Props {
  article: Article;
}

export function ArticleMasthead({ article }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-border-subtle">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(224,40,46,0.10), transparent 70%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.06]" />

      {/* Same container + grid as the article body so title aligns with content */}
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8 pt-40 pb-12">
        <div className="grid gap-16 lg:grid-cols-[1fr_200px]">
          <div>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle mb-8">
              <Link href="/resources/blogs" className="hover:text-fg transition-colors">
                Furix Feed
              </Link>
              <span>/</span>
              <span className="text-fg-muted">{article.category}</span>
            </nav>

            {/* Category + classification chips */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <CategoryTag category={article.category} />
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                {article.classification && (
                  <span className="rounded border border-border-default px-2 py-0.5 text-fg-subtle">
                    {article.classification}
                  </span>
                )}
                {article.intelCode && (
                  <span className="rounded border border-brand-red/35 bg-brand-red/5 px-2 py-0.5 text-brand-red">
                    {article.intelCode}
                  </span>
                )}
              </div>
            </div>

            {/* Title */}
            <h1 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold tracking-[-0.022em] leading-[1.1] text-fg">
              {article.title}
            </h1>

            {/* Description */}
            <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.7] text-fg-muted max-w-[640px]">
              {article.description}
            </p>
          </div>

          {/* Empty right column — keeps visual alignment with the reading rail */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </header>
  );
}
