"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import HowItWorks from "@/components/HowItWorks";
import FeaturesGrid from "@/components/FeaturesGrid";
import Differentiators from "@/components/Differentiators";
import ComplianceBadges from "@/components/ComplianceBadges";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <FeaturesGrid />
        <Differentiators />
        <ComplianceBadges />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
