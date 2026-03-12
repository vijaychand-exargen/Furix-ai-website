"use client";

import SectionHeader from "./SectionHeader";
import Accordion from "@/components/ui/Accordion";
import type { FAQItem } from "@/lib/types";

interface FAQProps {
  badge?: string;
  heading?: string;
  items: FAQItem[];
}

export default function FAQ({
  badge = "FAQ",
  heading = "Frequently asked questions",
  items,
}: FAQProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <SectionHeader badge={badge} heading={heading} centered />
        <div className="mt-12">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
