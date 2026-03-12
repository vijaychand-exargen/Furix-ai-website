import AudienceTemplate from "@/components/templates/AudienceTemplate";
import { mediumBusiness } from "@/lib/content/customers";

export const metadata = {
  title: "Medium Business Security | Furix AI",
  description:
    "Scale your security posture as fast as your team grows. Furix AI unifies detection, response, and compliance for organizations of 100-1,000 employees.",
};

export default function MediumBusinessPage() {
  return <AudienceTemplate content={mediumBusiness} />;
}
