"use client";

import PageHero from "@/components/shared/PageHero";
import BenefitsGrid from "@/components/shared/BenefitsGrid";
import StatsRow from "@/components/shared/StatsRow";
import SocialProof from "@/components/shared/SocialProof";
import CTABanner from "@/components/shared/CTABanner";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/shared/SectionHeader";
import {
  Shield, AlertTriangle, Clock, DollarSign, Users, Lock,
  type LucideProps,
} from "lucide-react";
import type { AudiencePageContent } from "@/lib/types";

const iconMap: Record<string, React.FC<LucideProps>> = {
  Shield, AlertTriangle, Clock, DollarSign, Users, Lock,
};

interface AudienceTemplateProps {
  content: AudiencePageContent;
}

export default function AudienceTemplate({ content }: AudienceTemplateProps) {
  return (
    <>
      <PageHero {...content.hero} />

      {content.stats && <StatsRow stats={content.stats} />}

      {/* Pain Points */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            badge="CHALLENGES"
            heading="Pain points we solve"
            badgeVariant="amber"
          />
          <div className="mt-12 space-y-4">
            {content.painPoints.map((point, i) => {
              const Icon = iconMap[point.icon] || AlertTriangle;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="flex items-start gap-4 rounded-xl border border-border-custom/50 bg-bg-secondary/50 p-5 md:p-6">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-amber" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm text-text-secondary">{point.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <BenefitsGrid
        badge="CAPABILITIES"
        heading="How Furix helps"
        benefits={content.capabilities}
      />

      {content.testimonial && (
        <SocialProof testimonials={[content.testimonial]} />
      )}

      <CTABanner
        heading="See how Furix fits your organization"
        description="Get a personalized demo tailored to your industry and team size."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "View Pricing", href: "/pricing" }}
      />
    </>
  );
}
