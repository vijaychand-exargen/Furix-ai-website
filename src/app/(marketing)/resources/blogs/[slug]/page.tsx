import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArticleMasthead,
  ArticleByline,
  ArticleBody,
  NewsletterInline,
  ReadingRail,
  RelatedArticles,
  ShareKit,
} from "@/components/blog";
import { getArticle, ARTICLES } from "@/lib/blog";
import type { ArticleSummary } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article Not Found | Furix Feed" };
  return {
    title: `${article.title} | Furix Feed`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: [{ url: article.hero.src }],
    },
  };
}

function toSummary(a: (typeof ARTICLES)[number]): ArticleSummary {
  const { body, ...rest } = a;
  void body;
  return rest as ArticleSummary;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `https://furix.ai/resources/blogs/${article.slug}`;

  // Other articles for the "More from Furix Feed" section
  const related = ARTICLES.filter((a) => a.slug !== slug).map(toSummary);

  return (
    <>
      {/* ── Text-only masthead ── */}
      <ArticleMasthead article={article} />

      {/* ── Article layout ── */}
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8 pb-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_200px]">

          {/* ── Left: article content ── */}
          <article className="min-w-0">

            {/* Hero image — constrained, right-sized */}
            {article.hero?.src && (
              <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border-subtle">
                <Image
                  src={article.hero.src}
                  alt={article.hero.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 780px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            {/* Byline */}
            <div className="mt-8">
              <ArticleByline
                author={article.author}
                publishedAt={article.publishedAt}
                updatedAt={article.updatedAt}
                readTime={article.readTime}
              />
            </div>

            {/* Body */}
            <div className="mt-10">
              <ArticleBody blocks={article.body} />
            </div>

            {/* Newsletter CTA */}
            <NewsletterInline />

            {/* Share kit */}
            <ShareKit
              article={toSummary(article)}
            />
          </article>

          {/* ── Right: sticky table of contents ── */}
          <ReadingRail blocks={article.body} url={url} title={article.title} />
        </div>
      </div>

      {/* ── Related articles ── */}
      {related.length > 0 && <RelatedArticles articles={related} />}
    </>
  );
}
