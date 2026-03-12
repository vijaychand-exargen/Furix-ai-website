import AudienceTemplate from "@/components/templates/AudienceTemplate";
import { enterprise } from "@/lib/content/customers";

export const metadata = {
  title: "Enterprise Security | Furix AI",
  description:
    "Autonomous security at enterprise scale. AI-powered detection, response, and compliance for organizations with 1,000+ employees and complex hybrid environments.",
};

export default function EnterprisePage() {
  return <AudienceTemplate content={enterprise} />;
}
