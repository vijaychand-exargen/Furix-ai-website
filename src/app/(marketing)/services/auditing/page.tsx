import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { auditing } from "@/lib/content/services";

export const metadata = {
  title: "Security Audit & Assessment | Furix AI",
  description:
    "Comprehensive security audits covering SOC 2, ISO 27001, HIPAA, PCI DSS, and GDPR to identify gaps and accelerate compliance.",
};

export default function AuditingPage() {
  return <ServiceDetailTemplate content={auditing} />;
}
