"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

interface SectionHeaderProps {
  badge: string;
  heading: string;
  description?: string;
  badgeVariant?: "cyan" | "amber";
  centered?: boolean;
}

export default function SectionHeader({
  badge,
  heading,
  description,
  badgeVariant = "cyan",
  centered = false,
}: SectionHeaderProps) {
  const badgeColor = badgeVariant === "cyan" ? "text-accent-cyan" : "text-accent-amber";

  return (
    <ScrollReveal>
      <div className={centered ? "text-center" : ""}>
        <p className={`mb-2 font-mono text-xs tracking-wider uppercase ${badgeColor}`}>
          {badge}
        </p>
        <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
          {heading}
        </h2>
        {description && (
          <p className={`mt-4 text-base text-text-secondary md:text-lg ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}
