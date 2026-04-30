"use client";

import PageHero from "@/components/shared/PageHero";
import ProcessSteps from "@/components/shared/ProcessSteps";
import BenefitsGrid from "@/components/shared/BenefitsGrid";
import CTABanner from "@/components/shared/CTABanner";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/shared/SectionHeader";
import { CheckCircle2 } from "lucide-react";
import type { ServicePageContent } from "@/lib/types";

interface ServiceDetailTemplateProps {
  content: ServicePageContent;
}

export default function ServiceDetailTemplate({ content }: ServiceDetailTemplateProps) {
  return (
    <>
      <PageHero {...content.hero} />

      {/* Service Scope */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader badge="WHAT'S INCLUDED" heading="Service scope" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {content.scope.map((group, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass rounded-xl p-6 h-full">
                  <h3 className="font-display text-lg font-semibold text-text-primary mb-4">
                    {group.title}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                        <span className="text-sm text-text-secondary">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps
        badge="OUR PROCESS"
        heading="How we deliver"
        steps={content.processSteps}
      />

      <BenefitsGrid
        badge="WHY US"
        heading="What sets us apart"
        benefits={content.differentiators}
      />

      <CTABanner
        heading="Let's discuss your security needs"
        description="Talk to our team about how we can help protect your organization."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "View All Services", href: "/services" }}
      />
    </>
  );
}
