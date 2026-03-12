import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { securityAlerts } from "@/lib/content/resources";

export const metadata = {
  title: "Security Alerts | Furix AI",
  description: "Real-time notifications about critical vulnerabilities and active exploits affecting your stack.",
};

export default function SecurityAlertsPage() {
  return <ContentListingTemplate content={securityAlerts} />;
}
