import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { siem } from "@/lib/content/platform";

export const metadata = {
  title: "SIEM | Furix AI",
  description:
    "Next-generation security information and event management with AI-powered log analysis, smart ingestion, and lightning-fast search.",
};

export default function SIEMPage() {
  return <ProductDetailTemplate content={siem} />;
}
