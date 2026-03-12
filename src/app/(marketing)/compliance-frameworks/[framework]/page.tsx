import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import SectionHeader from "@/components/shared/SectionHeader";
import { frameworks } from "@/lib/content/compliance-frameworks";

interface FrameworkPageProps {
  params: Promise<{ framework: string }>;
}

export function generateStaticParams() {
  return frameworks.map((fw) => ({ framework: fw.slug }));
}

export async function generateMetadata({ params }: FrameworkPageProps) {
  const { framework: slug } = await params;
  const fw = frameworks.find((f) => f.slug === slug);
  if (!fw) return { title: "Framework Not Found | Furix AI" };
  return {
    title: `${fw.shortName} Compliance | Furix AI`,
    description: fw.description,
  };
}

export default async function FrameworkDetailPage({ params }: FrameworkPageProps) {
  const { framework: slug } = await params;
  const fw = frameworks.find((f) => f.slug === slug);
  if (!fw) notFound();

  return (
    <>
      <PageHero
        badge={fw.shortName}
        heading={fw.name}
        headingAccent="compliance"
        description={fw.description}
        primaryCTA={{ label: "Start Free Trial", href: "#cta" }}
        secondaryCTA={{ label: "Talk to an Expert", href: "#cta" }}
      />

      {/* Key Requirements */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            badge="KEY REQUIREMENTS"
            heading={`What ${fw.shortName} requires`}
            description={`Core requirements and controls mandated by ${fw.name}.`}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {fw.keyRequirements.map((req, i) => (
              <li key={i} className="glass flex items-start gap-4 rounded-xl p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                <span className="text-sm leading-relaxed text-text-secondary">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How Furix Helps */}
      <section className="relative py-20 md:py-28">
        <div className="dot-pattern absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            badge="HOW FURIX HELPS"
            heading={`Automate ${fw.shortName} compliance`}
            description="Furix AI maps your security controls directly to framework requirements and provides continuous compliance monitoring."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {fw.howWeHelp.map((item, i) => (
              <li key={i} className="glass flex items-start gap-4 rounded-xl p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                <span className="text-sm leading-relaxed text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        heading={`Achieve ${fw.shortName} compliance faster`}
        description={`Let Furix AI automate your ${fw.shortName} compliance program with continuous monitoring and audit-ready evidence.`}
        primaryCTA={{ label: "Start Free Trial", href: "#cta" }}
        secondaryCTA={{ label: "Schedule a Demo", href: "#cta" }}
      />
    </>
  );
}
