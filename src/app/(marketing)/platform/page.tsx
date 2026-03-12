import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { platformOverview } from "@/lib/content/platform";

export const metadata = {
  title: "Platform | Furix AI",
  description:
    "One unified, agentless platform for complete cyber defense — asset discovery, vulnerability management, compliance automation, and AI-driven threat detection.",
};

export default function PlatformPage() {
  return <ProductDetailTemplate content={platformOverview} />;
}
