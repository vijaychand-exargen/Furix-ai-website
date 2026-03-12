import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { solutionsOverview } from "@/lib/content/solutions";

export const metadata = {
  title: "Solutions | Furix AI",
  description:
    "Explore Furix AI's comprehensive suite of agentless cybersecurity solutions for risk management, compliance automation, threat protection, and more.",
};

export default function SolutionsPage() {
  return <ProductDetailTemplate content={solutionsOverview} />;
}
