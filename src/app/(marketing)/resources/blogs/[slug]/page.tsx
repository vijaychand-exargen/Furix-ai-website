import { notFound } from "next/navigation";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { blogs } from "@/lib/content/resources";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogs.items.map((item) => {
    const segments = item.href.split("/");
    return { slug: segments[segments.length - 1] };
  });
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogs.items.find((item) => item.href.endsWith(`/${slug}`));
  if (!post) return { title: "Post Not Found | Furix AI" };
  return {
    title: `${post.title} | Furix AI Blog`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogs.items.find((item) => item.href.endsWith(`/${slug}`));
  if (!post) notFound();

  return (
    <>
      <PageHero
        badge={post.category ?? "BLOG"}
        heading={post.title}
        description={post.description}
      />

      <article className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {post.date && (
            <p className="mb-8 font-mono text-sm text-text-secondary">{post.date}</p>
          )}
          <div className="prose prose-invert max-w-none">
            <div className="glass rounded-xl p-8">
              <p className="text-base leading-relaxed text-text-secondary">
                This is a placeholder for the full blog post content. In a production environment,
                this would be populated from a CMS or MDX files with the complete article text,
                images, and code examples.
              </p>
              <p className="mt-6 text-base leading-relaxed text-text-secondary">
                The Furix AI platform provides the tools and insights discussed in this article.
                Contact our team to learn more about how these concepts apply to your organization.
              </p>
            </div>
          </div>
        </div>
      </article>

      <CTABanner
        heading="Want to learn more?"
        description="Talk to our security experts about implementing these strategies in your organization."
        primaryCTA={{ label: "Get in Touch", href: "#cta" }}
        secondaryCTA={{ label: "Start Free Trial", href: "#cta" }}
      />
    </>
  );
}
