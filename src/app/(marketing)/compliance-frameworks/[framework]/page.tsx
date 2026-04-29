import { notFound } from "next/navigation";
import { CheckCircle2, Clock } from "lucide-react";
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
  if (!fw) return { title: "Framework Not Found" };
  const suffix = fw.status === "live" ? "" : " (Roadmap)";
  return {
    title: `${fw.shortName} Compliance${suffix}`,
    description: fw.description,
  };
}

export default async function FrameworkDetailPage({ params }: FrameworkPageProps) {
  const { framework: slug } = await params;
  const fw = frameworks.find((f) => f.slug === slug);
  if (!fw) notFound();

  const isLive = fw.status === "live";
  const etaLabel = fw.eta ?? "Coming soon";

  return (
    <>
      <PageHero
        badge={fw.shortName}
        heading={fw.name}
        headingAccent="compliance"
        description={fw.description}
        primaryCTA={
          isLive
            ? { label: "Request Early Access", href: "/#cta" }
            : { label: "Get notified at launch", href: "/#cta" }
        }
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" }}
      />

      {!isLive && (
        <section className="pt-6">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/5 p-5"
            >
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-warning">
                  {etaLabel}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                  {fw.shortName} mapping is on the Furix roadmap. The framework
                  reference and Furix&apos;s planned coverage are documented below
                  — automated assessment ships once the SCF crosswalk seed is
                  validated by our compliance team. Add yourself to the waitlist
                  to get notified when it goes live.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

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
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <span className="text-sm leading-relaxed text-text-secondary">
                  {req}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How Furix Helps / Plans to help */}
      <section className="relative py-20 md:py-28">
        <div className="dot-pattern absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            badge={isLive ? "HOW FURIX HELPS" : "PLANNED COVERAGE"}
            heading={
              isLive
                ? `Automate ${fw.shortName} compliance`
                : `${fw.shortName} coverage on the Furix roadmap`
            }
            description={
              isLive
                ? "Furix AI maps your security controls directly to framework requirements and provides continuous compliance monitoring."
                : `Once ${fw.shortName} ships, Furix will deliver the following capabilities. Today this framework is documented for reference and prioritised on our roadmap.`
            }
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {fw.howWeHelp.map((item, i) => (
              <li key={i} className="glass flex items-start gap-4 rounded-xl p-5">
                <CheckCircle2
                  className={
                    "mt-0.5 h-5 w-5 shrink-0 " +
                    (isLive ? "text-brand-red" : "text-warning")
                  }
                />
                <span className="text-sm leading-relaxed text-text-secondary">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        heading={
          isLive
            ? `Achieve ${fw.shortName} compliance faster`
            : `Be first when ${fw.shortName} ships`
        }
        description={
          isLive
            ? `Let Furix AI automate your ${fw.shortName} compliance program with continuous monitoring and audit-ready evidence.`
            : `Join the waitlist to get notified the moment ${fw.shortName} mapping is live, plus early-access onboarding.`
        }
        primaryCTA={
          isLive
            ? { label: "Request Early Access", href: "/#cta" }
            : { label: "Notify me at launch", href: "/#cta" }
        }
        secondaryCTA={{ label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" }}
      />
    </>
  );
}
