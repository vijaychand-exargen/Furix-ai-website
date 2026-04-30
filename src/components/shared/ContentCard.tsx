import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ContentItem } from "@/lib/types";

export default function ContentCard({ title, description, href, category, date }: ContentItem) {
  return (
    <Link href={href} className="group block">
      <div className="glass h-full rounded-xl p-6 transition-all duration-300 hover:border-brand-red/20 hover:shadow-[0_0_30px_rgba(0,240,255,0.06)]">
        {(category || date) && (
          <div className="mb-3 flex items-center gap-3">
            {category && (
              <span className="rounded-full bg-brand-red/10 px-3 py-1 font-mono text-xs text-brand-red">
                {category}
              </span>
            )}
            {date && <span className="text-xs text-text-secondary">{date}</span>}
          </div>
        )}
        <h3 className="font-display text-lg font-semibold text-text-primary group-hover:text-brand-red transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{description}</p>
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-red">
          Read more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
