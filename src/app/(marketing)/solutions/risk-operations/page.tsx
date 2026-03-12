import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { riskOperations } from "@/lib/content/solutions";

export const metadata = {
  title: "Risk Operations | Furix AI",
  description:
    "Centralize risk visibility across your entire digital estate with AI-powered risk aggregation, prioritization, and operational workflows.",
};

export default function RiskOperationsPage() {
  return <ProductDetailTemplate content={riskOperations} />;
}
