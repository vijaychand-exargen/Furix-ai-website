import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { aiRiskManagement } from "@/lib/content/platform";

export const metadata = {
  title: "AI Risk Management",
  description:
    "AI-powered risk scoring and intelligent analysis that transforms raw security data into actionable risk intelligence with predictive insights.",
};

export default function AIRiskManagementPage() {
  return <ProductDetailTemplate content={aiRiskManagement} />;
}
