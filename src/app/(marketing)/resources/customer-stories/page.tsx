import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { customerStories } from "@/lib/content/resources";

export const metadata = {
  title: "Customer Stories | Furix AI",
  description: "See how organizations across industries use Furix AI to reduce risk, achieve compliance, and strengthen their security posture.",
};

export default function CustomerStoriesPage() {
  return <ContentListingTemplate content={customerStories} />;
}
