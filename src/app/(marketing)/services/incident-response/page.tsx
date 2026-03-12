import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { incidentResponse } from "@/lib/content/services";

export const metadata = {
  title: "Incident Response & Recovery | Furix AI",
  description:
    "Rapid incident response with 1-hour SLA. Expert containment, forensic investigation, and full recovery to minimize business impact.",
};

export default function IncidentResponsePage() {
  return <ServiceDetailTemplate content={incidentResponse} />;
}
