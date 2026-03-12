"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import ContentCard from "./ContentCard";
import type { ContentItem } from "@/lib/types";

interface ContentGridProps {
  items: ContentItem[];
  columns?: 2 | 3;
}

export default function ContentGrid({ items, columns = 3 }: ContentGridProps) {
  const gridCols = columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className={`grid gap-6 ${gridCols}`}>
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <ContentCard {...item} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
