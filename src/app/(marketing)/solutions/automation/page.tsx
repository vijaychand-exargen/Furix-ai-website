import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { automation } from "@/lib/content/solutions";

export const metadata = {
  title: "Security Automation | Furix AI",
  description:
    "Eliminate repetitive security tasks with no-code workflow automation, 100+ integrations, and AI-driven orchestration.",
};

export default function AutomationPage() {
  return <ProductDetailTemplate content={automation} />;
}
