import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { servicesOverview } from "@/lib/content/services";

export const metadata = {
  title: "Cybersecurity Services | Furix AI",
  description:
    "End-to-end cybersecurity services including managed security, vCISO, VAPT, SOC, consulting, auditing, and incident response.",
};

export default function ServicesPage() {
  return <ProductDetailTemplate content={servicesOverview} />;
}
