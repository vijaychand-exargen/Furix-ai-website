import AudienceTemplate from "@/components/templates/AudienceTemplate";
import { government } from "@/lib/content/customers";

export const metadata = {
  title: "Government Security | Furix AI",
  description:
    "FedRAMP-ready, FISMA-aligned autonomous security for government agencies. Compliance-first architecture with advanced threat detection and cleared support personnel.",
};

export default function GovernmentPage() {
  return <AudienceTemplate content={government} />;
}
