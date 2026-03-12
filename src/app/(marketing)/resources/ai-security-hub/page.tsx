import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { aiSecurityHub } from "@/lib/content/resources";

export const metadata = {
  title: "AI Security Hub | Furix AI",
  description: "Research, frameworks, and practical guidance for securing AI/ML systems and leveraging AI for cyber defense.",
};

export default function AiSecurityHubPage() {
  return <ContentListingTemplate content={aiSecurityHub} />;
}
