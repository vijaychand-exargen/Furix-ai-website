import PageHero from "@/components/shared/PageHero";
import BenefitsGrid from "@/components/shared/BenefitsGrid";
import ProcessSteps from "@/components/shared/ProcessSteps";
import CTABanner from "@/components/shared/CTABanner";
import type { Feature, ProcessStep } from "@/lib/types";

const partnerBenefits: Feature[] = [
  {
    icon: "TrendingUp",
    title: "Recurring Revenue",
    description:
      "Earn predictable, recurring margins on every Furix AI subscription you manage. Our partner pricing is designed to grow with your client base.",
  },
  {
    icon: "Shield",
    title: "White-Label Solutions",
    description:
      "Offer Furix AI under your own brand with our white-label program. Deliver enterprise-grade security without building from scratch.",
  },
  {
    icon: "Users",
    title: "Dedicated Partner Support",
    description:
      "Get priority access to our partner engineering team, co-selling support, and a dedicated partner success manager.",
  },
  {
    icon: "Layers",
    title: "Multi-Tenant Dashboard",
    description:
      "Manage all your clients from a single MSP console with tenant isolation, consolidated reporting, and centralized policy management.",
  },
  {
    icon: "Zap",
    title: "Sales Enablement",
    description:
      "Access co-branded collateral, demo environments, proposal templates, and competitive battle cards to accelerate deal closure.",
  },
  {
    icon: "Brain",
    title: "Technical Training",
    description:
      "Free certification programs for your engineers covering deployment, configuration, and advanced threat response using Furix AI.",
  },
];

const partnerSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Apply",
    description:
      "Complete the partner application form with details about your organization, client base, and security practice.",
  },
  {
    number: "02",
    title: "Onboard",
    description:
      "Our partner team will review your application, schedule an onboarding call, and set up your MSP console and demo environment.",
  },
  {
    number: "03",
    title: "Grow",
    description:
      "Start deploying Furix AI for your clients, leverage co-selling support, and earn recurring revenue as your practice scales.",
  },
];

export const metadata = {
  title: "Partner Program",
  description: "Join the Furix AI MSP Partner Program. Earn recurring revenue while delivering enterprise-grade security to your clients.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        badge="PARTNER PROGRAM"
        heading="Grow your security practice"
        headingAccent="with Furix AI"
        description="Join our MSP Partner Program and deliver enterprise-grade vulnerability management and compliance automation to your clients while building recurring revenue."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Partner%20Program%20Enquiry" }}
        centered
      />

      <BenefitsGrid
        badge="PARTNER BENEFITS"
        heading="Everything you need to succeed"
        description="We invest in your success with tools, training, and support designed for managed security providers."
        benefits={partnerBenefits}
      />

      <ProcessSteps
        badge="HOW IT WORKS"
        heading="Become a partner in three steps"
        steps={partnerSteps}
      />

      <CTABanner
        heading="Ready to partner with Furix AI?"
        description="Apply today and start delivering next-generation security to your clients within weeks."
        primaryCTA={{ label: "Request Early Access", href: "/#cta" }}
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Partner%20Program%20Enquiry" }}
      />
    </>
  );
}
