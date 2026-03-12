"use client";

import Hero from "@/components/homepage/Hero";
import ProblemSection from "@/components/homepage/ProblemSection";
import HowItWorks from "@/components/homepage/HowItWorks";
import FeaturesGrid from "@/components/homepage/FeaturesGrid";
import Differentiators from "@/components/homepage/Differentiators";
import ComplianceBadges from "@/components/homepage/ComplianceBadges";
import CTASection from "@/components/homepage/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <Differentiators />
      <ComplianceBadges />
      <CTASection />
    </>
  );
}
