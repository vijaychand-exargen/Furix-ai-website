import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { vciso } from "@/lib/content/services";

export const metadata = {
  title: "Virtual CISO (vCISO) | Furix AI",
  description:
    "Executive-level security leadership on demand. Strategic advisory, governance frameworks, and compliance guidance without the full-time hire.",
};

export default function VCISOPage() {
  return <ServiceDetailTemplate content={vciso} />;
}
