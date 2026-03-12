import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { consulting } from "@/lib/content/services";

export const metadata = {
  title: "Security Consulting | Furix AI",
  description:
    "Pragmatic security strategy and consulting to design, build, and mature your security program aligned with business objectives.",
};

export default function ConsultingPage() {
  return <ServiceDetailTemplate content={consulting} />;
}
