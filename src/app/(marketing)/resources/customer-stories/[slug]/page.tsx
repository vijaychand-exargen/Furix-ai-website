import { notFound } from "next/navigation";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import { customerStories } from "@/lib/content/resources";

interface CustomerStoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return customerStories.items.map((item) => {
    const segments = item.href.split("/");
    return { slug: segments[segments.length - 1] };
  });
}

export async function generateMetadata({ params }: CustomerStoryPageProps) {
  const { slug } = await params;
  const story = customerStories.items.find((item) => item.href.endsWith(`/${slug}`));
  if (!story) return { title: "Story Not Found" };
  return {
    title: story.title,
    description: story.description,
  };
}

export default async function CustomerStoryPage({ params }: CustomerStoryPageProps) {
  const { slug } = await params;
  const story = customerStories.items.find((item) => item.href.endsWith(`/${slug}`));
  if (!story) notFound();

  return (
    <>
      <PageHero
        badge={story.category ?? "CUSTOMER STORY"}
        heading={story.title}
        description={story.description}
      />

      <article className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {story.date && (
            <p className="mb-8 font-mono text-sm text-text-secondary">{story.date}</p>
          )}
          <div className="space-y-8">
            <div className="glass rounded-xl p-8">
              <h2 className="mb-4 font-display text-xl font-bold text-text-primary">The Challenge</h2>
              <p className="text-base leading-relaxed text-text-secondary">
                This is a placeholder for the customer challenge description. In production,
                this would detail the specific security and compliance challenges the organization
                faced before implementing Furix AI.
              </p>
            </div>

            <div className="glass rounded-xl p-8">
              <h2 className="mb-4 font-display text-xl font-bold text-text-primary">The Solution</h2>
              <p className="text-base leading-relaxed text-text-secondary">
                This section would describe how Furix AI was deployed, which features were
                leveraged, and how the implementation process unfolded across the organization.
              </p>
            </div>

            <div className="glass rounded-xl p-8">
              <h2 className="mb-4 font-display text-xl font-bold text-text-primary">The Results</h2>
              <p className="text-base leading-relaxed text-text-secondary">
                This section would highlight measurable outcomes such as reduction in
                vulnerability remediation time, compliance audit preparation savings,
                and overall improvement in security posture.
              </p>
            </div>
          </div>
        </div>
      </article>

      <CTABanner
        heading="Ready to achieve similar results?"
        description="See how Furix AI can transform your security operations and compliance program."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" }}
      />
    </>
  );
}
