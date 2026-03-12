import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { platformCompliance } from "@/lib/content/platform";

export const metadata = {
  title: "Compliance | Furix AI",
  description:
    "Automated compliance mapping to 25+ frameworks with continuous monitoring, evidence collection, and audit-ready reporting.",
};

export default function CompliancePage() {
  return <ProductDetailTemplate content={platformCompliance} />;
}
