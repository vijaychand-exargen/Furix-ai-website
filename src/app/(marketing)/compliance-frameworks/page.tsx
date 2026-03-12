import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import GlassCard from "@/components/ui/GlassCard";
import { frameworks } from "@/lib/content/compliance-frameworks";

export const metadata = {
  title: "Compliance Frameworks | Furix AI",
  description: "Achieve and maintain compliance across 15+ regulatory frameworks with automated mapping, continuous monitoring, and audit-ready reporting.",
};

export default function ComplianceFrameworksPage() {
  return (
    <>
      <PageHero
        badge="COMPLIANCE"
        heading="Every framework,"
        headingAccent="one platform"
        description="Map your security controls to 15+ regulatory and industry frameworks simultaneously. Achieve continuous compliance with automated evidence collection and real-time dashboards."
        centered
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {frameworks.map((fw) => (
              <Link key={fw.slug} href={`/compliance-frameworks/${fw.slug}`} className="group block">
                <GlassCard className="h-full transition-all duration-300 group-hover:border-accent-cyan/20 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.06)]">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {fw.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-accent-cyan/10 px-3 py-1 font-mono text-xs text-accent-cyan"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">
                    {fw.shortName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-text-secondary">{fw.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary line-clamp-3">
                    {fw.description}
                  </p>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Simplify compliance across every framework"
        description="See how Furix AI automates compliance mapping, evidence collection, and audit reporting for your organization."
        primaryCTA={{ label: "Start Free Trial", href: "#cta" }}
        secondaryCTA={{ label: "Talk to an Expert", href: "#cta" }}
      />
    </>
  );
}
