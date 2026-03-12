import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { securityAdvisories } from "@/lib/content/resources";

export const metadata = {
  title: "Security Advisories | Furix AI",
  description: "In-depth analysis and remediation guidance for significant security vulnerabilities.",
};

export default function SecurityAdvisoriesPage() {
  return <ContentListingTemplate content={securityAdvisories} />;
}
