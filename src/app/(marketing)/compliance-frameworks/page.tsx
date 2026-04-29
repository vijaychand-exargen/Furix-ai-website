import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import GlassCard from "@/components/ui/GlassCard";
import { frameworks } from "@/lib/content/compliance-frameworks";

export const metadata = {
  title: "Compliance Frameworks",
  description:
    "Map your controls to 15+ regulatory frameworks with automated mapping, continuous monitoring, and audit-ready reporting.",
};

export default function ComplianceFrameworksPage() {
  const liveCount = frameworks.filter((f) => f.status === "live").length;

  return (
    <>
      <PageHero
        badge="COMPLIANCE"
        heading="Every framework,"
        headingAccent="one platform"
        description={`${liveCount} framework${liveCount === 1 ? "" : "s"} live today, with the rest of our 15-framework roadmap shipping through the year. Every mapping is built on Furix's in-house SCF crosswalk so claims are traceable to a controlled source.`}
        centered
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {frameworks.map((fw) => {
              const isLive = fw.status === "live";
              return (
                <Link
                  key={fw.slug}
                  href={`/compliance-frameworks/${fw.slug}`}
                  className="group block"
                >
                  <GlassCard className="relative h-full transition-all duration-300 group-hover:border-brand-red/20 group-hover:shadow-[0_0_30px_rgba(224,40,46,0.10)]">
                    {/* Status pill — top-right */}
                    <span
                      className={
                        "absolute right-4 top-4 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.10em] " +
                        (isLive
                          ? "bg-success/10 text-success border border-success/30"
                          : "bg-warning/10 text-warning border border-warning/30")
                      }
                      aria-label={isLive ? "Available now" : "Coming soon"}
                    >
                      {isLive ? "Live" : fw.eta ?? "Coming soon"}
                    </span>

                    <div className="mb-3 flex flex-wrap gap-2 pr-24">
                      {fw.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-brand-red/10 px-3 py-1 font-mono text-xs text-brand-red"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-text-primary group-hover:text-brand-red transition-colors">
                      {fw.shortName}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-text-secondary">
                      {fw.name}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary line-clamp-3">
                      {fw.description}
                    </p>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Simplify compliance across every framework"
        description="See how Furix AI automates compliance mapping, evidence collection, and audit reporting — and get notified the moment a roadmap framework goes live."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" }}
      />
    </>
  );
}
