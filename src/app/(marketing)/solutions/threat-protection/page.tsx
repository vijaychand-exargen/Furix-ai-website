import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { threatProtection } from "@/lib/content/solutions";

export const metadata = {
  title: "Threat Protection | Furix AI",
  description:
    "Stay ahead of adversaries with AI-powered attack surface monitoring, threat intelligence correlation, and proactive exposure management.",
};

export default function ThreatProtectionPage() {
  return <ProductDetailTemplate content={threatProtection} />;
}
