import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { resourcesHub } from "@/lib/content/resources";

export const metadata = {
  title: "Resources | Furix AI",
  description: "Explore security research, threat intelligence, customer stories, and expert insights from Furix AI.",
};

export default function ResourcesPage() {
  return <ContentListingTemplate content={resourcesHub} />;
}
