import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { solutionsCompliance } from "@/lib/content/solutions";

export const metadata = {
  title: "Compliance Automation | Furix AI",
  description:
    "Automate evidence collection, control mapping, and audit preparation across 30+ compliance frameworks. Stay audit-ready year-round.",
};

export default function CompliancePage() {
  return <ProductDetailTemplate content={solutionsCompliance} />;
}
