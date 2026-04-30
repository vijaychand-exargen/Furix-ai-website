import PageHero from "@/components/shared/PageHero";
import PricingCard from "@/components/shared/PricingCard";
import ComparisonTable from "@/components/shared/ComparisonTable";
import FAQ from "@/components/shared/FAQ";
import CTABanner from "@/components/shared/CTABanner";
import SectionHeader from "@/components/shared/SectionHeader";
import { pricingTiers, comparisonFeatures, pricingFAQ } from "@/lib/content/pricing";

export const metadata = {
  title: "Pricing",
  description: "Transparent pricing that scales with your security needs. Choose the plan that fits your organization.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="PRICING"
        heading="Security that scales"
        headingAccent="with you"
        description="Transparent, predictable pricing with no hidden fees. Choose the plan that matches your security maturity and scale."
        centered
      />

      {/* Pricing Cards */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {pricingTiers.map((tier) => (
              <PricingCard key={tier.name} {...tier} />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            badge="COMPARE PLANS"
            heading="Feature-by-feature comparison"
            description="See exactly what is included in each plan so you can make the right choice for your team."
            centered
          />
          <div className="mt-12">
            <ComparisonTable features={comparisonFeatures} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        badge="PRICING FAQ"
        heading="Common questions about pricing"
        items={pricingFAQ}
      />

      {/* CTA */}
      <CTABanner
        heading="Ready to secure your organization?"
        description="Start your free trial today or talk to our team about an Enterprise plan tailored to your needs."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" }}
      />
    </>
  );
}
