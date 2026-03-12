"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

interface CTABannerProps {
  heading: string;
  description: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

export default function CTABanner({ heading, description, primaryCTA, secondaryCTA }: CTABannerProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass rounded-2xl p-10 text-center md:p-16">
            <div className="grid-pattern absolute inset-0 rounded-2xl opacity-10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl">
                {heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-text-secondary md:text-lg">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button href={primaryCTA.href}>{primaryCTA.label}</Button>
                {secondaryCTA && (
                  <Button href={secondaryCTA.href} variant="secondary">
                    {secondaryCTA.label}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
