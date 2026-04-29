import PageHero from "@/components/shared/PageHero";
import FeatureShowcase from "@/components/shared/FeatureShowcase";
import BenefitsGrid from "@/components/shared/BenefitsGrid";
import ProcessSteps from "@/components/shared/ProcessSteps";
import StatsRow from "@/components/shared/StatsRow";
import CTABanner from "@/components/shared/CTABanner";
import type { ProductPageContent } from "@/lib/types";

interface ProductDetailTemplateProps {
  content: ProductPageContent;
}

export default function ProductDetailTemplate({ content }: ProductDetailTemplateProps) {
  return (
    <>
      <PageHero {...content.hero} />
      {content.stats && <StatsRow stats={content.stats} />}
      <FeatureShowcase items={content.showcaseItems} />
      <BenefitsGrid
        badge="KEY BENEFITS"
        heading="Why teams choose this"
        benefits={content.benefits}
      />
      {content.processSteps && (
        <ProcessSteps
          badge="HOW IT WORKS"
          heading="Get started in minutes"
          steps={content.processSteps}
        />
      )}
      <CTABanner
        heading="Ready to get started?"
        description="Deploy in minutes. See results immediately. No agents required."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "See Platform Overview", href: "/platform" }}
      />
    </>
  );
}
