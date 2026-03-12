import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { vapt } from "@/lib/content/services";

export const metadata = {
  title: "Vulnerability Assessment & Penetration Testing | Furix AI",
  description:
    "Comprehensive VAPT services combining automated scanning with expert manual testing to identify and remediate security weaknesses.",
};

export default function VAPTPage() {
  return <ServiceDetailTemplate content={vapt} />;
}
