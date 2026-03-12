import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { globalThreatReport } from "@/lib/content/resources";

export const metadata = {
  title: "Global Threat Report | Furix AI",
  description: "Annual analysis of the global threat landscape with trends, statistics, and forecasts.",
};

export default function GlobalThreatReportPage() {
  return <ContentListingTemplate content={globalThreatReport} />;
}
