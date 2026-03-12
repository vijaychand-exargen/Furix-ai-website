import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { anomalyDetection } from "@/lib/content/solutions";

export const metadata = {
  title: "Anomaly Detection | Furix AI",
  description:
    "Identify insider threats, zero-day attacks, and suspicious patterns with AI-powered behavioral anomaly detection that learns your environment.",
};

export default function AnomalyDetectionPage() {
  return <ProductDetailTemplate content={anomalyDetection} />;
}
