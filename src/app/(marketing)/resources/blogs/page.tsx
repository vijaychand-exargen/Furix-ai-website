import ContentListingTemplate from "@/components/templates/ContentListingTemplate";
import { blogs } from "@/lib/content/resources";

export const metadata = {
  title: "Blog | Furix AI",
  description: "Expert perspectives on cybersecurity strategy, emerging threats, and technology trends from the Furix AI team.",
};

export default function BlogsPage() {
  return <ContentListingTemplate content={blogs} />;
}
