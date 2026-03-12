import AudienceTemplate from "@/components/templates/AudienceTemplate";
import { smallBusiness } from "@/lib/content/customers";

export const metadata = {
  title: "Small Business Security | Furix AI",
  description:
    "Enterprise-grade autonomous security for teams of 1-100 employees. Deploy in minutes, stay compliant, and stop threats without a dedicated security team.",
};

export default function SmallBusinessPage() {
  return <AudienceTemplate content={smallBusiness} />;
}
