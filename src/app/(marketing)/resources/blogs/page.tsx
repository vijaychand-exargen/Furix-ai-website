import { ArticleCard, FurixStamp } from "@/components/blog";
import {
  ARTICLES,
  CATEGORIES,
  type ArticleSummary,
  type Article,
} from "@/lib/blog";

export const metadata = {
  title: "Furix Feed | Security Newsletter",
  description:
    "Real-time threat intelligence, detection engineering, and AI-security research from the Furix team.",
};

function toSummary(a: Article): ArticleSummary {
  const { body, ...rest } = a;
  void body;
  return rest as ArticleSummary;
}

export default function BlogsPage() {
  // Only show articles that have full bodies. New posts are added to ARTICLES
  // in src/lib/blog.ts once approved by the team.
  const published = ARTICLES.map(toSummary);
  const featured = published[0];
  const rest = published.slice(1);

  return (
    <main className="relative">
      {/* === Masthead === */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(224,40,46,0.16), transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.10]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-44 pb-16">
          <div className="flex items-center justify-between">
            <FurixStamp />
            <div className="hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="rounded-sm border border-border-default px-2 py-1 text-fg-muted">
                Refresh · Real-time
              </span>
              <span className="rounded-sm border border-brand-red/40 bg-brand-red/5 px-2 py-1 text-brand-red">
                Live feed
              </span>
            </div>
          </div>

          <div className="mt-12 flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">
              Furix Feed
            </p>
          </div>
          <h1 className="mt-4 text-[44px] sm:text-[56px] lg:text-[72px] font-semibold tracking-[-0.025em] leading-[1.04] text-fg max-w-4xl">
            The security feed
            <br />
            <span className="text-fg-muted">for teams that don&apos;t sleep.</span>
          </h1>
          <p className="mt-6 text-[18px] leading-relaxed text-fg-muted max-w-2xl">
            Live CVEs, attribution, detection engineering, and AI-security research — written by analysts running the same workloads you do.
          </p>
        </div>

        {/* Category bar */}
        <div className="border-y border-border-subtle bg-surface-1/40 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-3 overflow-x-auto">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle mr-2">
                Filter
              </span>
              <button className="rounded-full border border-border-strong bg-surface-2 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.10em] text-fg">
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className="rounded-full border border-border-default bg-surface-1 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.10em] text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === Featured === */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="flex items-baseline gap-3 mb-8">
          <span className="h-px w-8 bg-brand-red" />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
            Featured brief
          </p>
        </div>
        <ArticleCard article={featured} variant="featured" className="lg:max-w-5xl" />
      </section>

      {/* === Latest grid === */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="flex items-baseline justify-between gap-3 mb-8">
          <div className="flex items-baseline gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              {rest.length > 0 ? "Latest" : "More incoming"}
            </p>
          </div>
          {rest.length > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
              {rest.length} report{rest.length === 1 ? "" : "s"}
            </span>
          )}
        </div>

        {rest.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <div className="rounded-[var(--radius-lg)] border border-border-default bg-surface-1 px-8 py-12 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
              On the wire
            </p>
            <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.014em] text-fg">
              New briefings being prepped by the Furix research team.
            </h3>
            <p className="mt-3 text-[15px] text-fg-muted max-w-xl mx-auto leading-relaxed">
              We&apos;re drafting deeper coverage on AI-driven attacker tooling,
              compliance automation, and detection engineering. Subscribe below to
              get the next post the moment it ships.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
