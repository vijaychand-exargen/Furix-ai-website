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
import { getArticle, ARTICLES, RELATED_ARTICLES } from "@/lib/blog";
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
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `https://furix.ai/resources/blogs/${article.slug}`;

  return (
    <>
      <ArticleMasthead article={article} />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_220px] lg:gap-16">
          <article className="lg:max-w-[720px]">
            <ArticleByline
              author={article.author}
              publishedAt={article.publishedAt}
              updatedAt={article.updatedAt}
              readTime={article.readTime}
            />

            <div className="mt-10">
              <ArticleBody blocks={article.body} />
              <NewsletterInline />
              <ShareKit article={(({ body, ...rest }) => { void body; return rest as ArticleSummary; })(article)} />
            </div>
          </article>

          <ReadingRail blocks={article.body} url={url} title={article.title} />
        </div>
      </div>

      <RelatedArticles articles={RELATED_ARTICLES} />
    </>
  );
}
