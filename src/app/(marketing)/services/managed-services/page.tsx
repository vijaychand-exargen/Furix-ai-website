import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { managedServices } from "@/lib/content/services";

export const metadata = {
  title: "Managed Security Services | Furix AI",
  description:
    "24/7 managed security operations with continuous monitoring, threat detection, and incident response to protect your organization around the clock.",
};

export default function ManagedServicesPage() {
  return <ServiceDetailTemplate content={managedServices} />;
}
