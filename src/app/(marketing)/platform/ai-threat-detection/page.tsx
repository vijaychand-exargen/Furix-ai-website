import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { aiThreatDetection } from "@/lib/content/platform";

export const metadata = {
  title: "AI Threat Detection | Furix AI",
  description:
    "Autonomous threat identification and response using behavioral analysis, anomaly detection, and global threat intelligence correlation.",
};

export default function AIThreatDetectionPage() {
  return <ProductDetailTemplate content={aiThreatDetection} />;
}
