import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { remediation } from "@/lib/content/solutions";

export const metadata = {
  title: "AI-Powered Remediation | Furix AI",
  description:
    "Fix misconfigurations and vulnerabilities at machine speed with one-click auto-remediation, AI-generated playbooks, and full audit trails.",
};

export default function RemediationPage() {
  return <ProductDetailTemplate content={remediation} />;
}
