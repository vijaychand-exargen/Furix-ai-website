import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { maturityRiskAssessment } from "@/lib/content/solutions";

export const metadata = {
  title: "Maturity & Risk Assessment | Furix AI",
  description:
    "Benchmark your security posture with AI-powered maturity scoring, peer comparisons, and actionable roadmaps to close gaps.",
};

export default function MaturityRiskAssessmentPage() {
  return <ProductDetailTemplate content={maturityRiskAssessment} />;
}
