import PageHero from "@/components/shared/PageHero";
import ContentGrid from "@/components/shared/ContentGrid";
import CTABanner from "@/components/shared/CTABanner";
import type { ContentListingContent } from "@/lib/types";

interface ContentListingTemplateProps {
  content: ContentListingContent;
}

export default function ContentListingTemplate({ content }: ContentListingTemplateProps) {
  return (
    <>
      <PageHero {...content.hero} centered />
      <ContentGrid items={content.items} />
      <CTABanner
        heading="Stay ahead of threats"
        description="Get the latest security intelligence delivered to your inbox."
        primaryCTA={{ label: "Subscribe", href: "/#cta" }}
      />
    </>
  );
}
