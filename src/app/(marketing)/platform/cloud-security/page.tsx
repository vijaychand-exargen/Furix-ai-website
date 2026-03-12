import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { cloudSecurity } from "@/lib/content/platform";

export const metadata = {
  title: "Cloud Security | Furix AI",
  description:
    "Multi-cloud posture management and protection across AWS, Azure, and GCP with 1,000+ security checks and auto-remediation.",
};

export default function CloudSecurityPage() {
  return <ProductDetailTemplate content={cloudSecurity} />;
}
