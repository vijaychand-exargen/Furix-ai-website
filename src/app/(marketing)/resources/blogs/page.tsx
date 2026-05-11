import { ArticleCard, FurixStamp } from "@/components/blog";
import { ARTICLES, type ArticleSummary, type Article } from "@/lib/blog";

export const metadata = {
  title: "Furix Feed | Security Intelligence",
  description:
    "Real-time threat intelligence, detection engineering, and AI-security research from the Furix team.",
};

function toSummary(a: Article): ArticleSummary {
  const { body, ...rest } = a;
  void body;
  return rest as ArticleSummary;
}

export default function BlogsPage() {
  const articles = ARTICLES.map(toSummary);

  return (
    <main className="relative">
      {/* ── Masthead ── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 100%, rgba(224,40,46,0.13), transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.07]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-44 pb-20">
          <div className="flex items-center justify-between">
            <FurixStamp />
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="rounded-sm border border-border-default px-2 py-1 text-fg-muted">
                Refresh · Real-time
              </span>
              <span className="rounded-sm border border-brand-red/40 bg-brand-red/5 px-2 py-1 text-brand-red">
                Live feed
              </span>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-red">
              Furix Feed
            </p>
          </div>
          <h1 className="mt-5 text-[44px] sm:text-[56px] lg:text-[72px] font-semibold tracking-[-0.025em] leading-[1.04] text-fg max-w-4xl">
            The security feed
            <br />
            <span className="text-fg-muted">for teams that don&apos;t sleep.</span>
          </h1>
          <p className="mt-6 text-[18px] leading-relaxed text-fg-muted max-w-2xl">
            Live CVEs, attribution, detection engineering, and AI-security research —
            written by analysts running the same workloads you do.
          </p>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="border-t border-border-subtle" />

      {/* ── Articles grid ── */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brand-red" />
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">
              Latest briefings
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
            {articles.length} report{articles.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="border-t border-border-subtle">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
          <div className="rounded-2xl border border-border-default bg-surface-1 px-8 py-12 sm:px-12 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">
              Stay current
            </p>
            <h2 className="mt-4 text-[28px] sm:text-[36px] font-semibold tracking-[-0.018em] text-fg">
              Get the next briefing the moment it ships.
            </h2>
            <p className="mt-4 text-[16px] text-fg-muted max-w-xl mx-auto leading-relaxed">
              CVE alerts, threat actor attribution, and detection engineering — straight
              to your inbox. No noise, no marketing.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-lg border border-border-default bg-surface-2 px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-brand-red/40 focus:border-brand-red/50"
              />
              <button className="w-full sm:w-auto shrink-0 rounded-lg bg-brand-red px-6 py-2.5 text-[14px] font-medium text-white hover:bg-brand-red/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
