import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { soc } from "@/lib/content/services";

export const metadata = {
  title: "Security Operations Center (SOC) | Furix AI",
  description:
    "Fully managed SOC as a service with 24/7 monitoring, threat detection, investigation, and response powered by expert analysts.",
};

export default function SOCPage() {
  return <ServiceDetailTemplate content={soc} />;
}
