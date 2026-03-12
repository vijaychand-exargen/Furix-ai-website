"use client";

import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { HeroContent } from "@/lib/types";

interface PageHeroProps extends HeroContent {
  centered?: boolean;
}

export default function PageHero({
  badge,
  heading,
  headingAccent,
  description,
  primaryCTA,
  secondaryCTA,
  centered = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="dot-pattern absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/[0.03] to-transparent" />

      <div className={`relative mx-auto max-w-7xl px-6 lg:px-8 ${centered ? "text-center" : ""}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={centered ? "mx-auto max-w-3xl" : "max-w-3xl"}
        >
          <Badge>{badge}</Badge>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-text-primary md:text-5xl lg:text-6xl">
            {heading}{" "}
            {headingAccent && (
              <span className="text-accent-cyan glow-cyan-text">{headingAccent}</span>
            )}
          </h1>

          <p className={`mt-6 text-lg leading-relaxed text-text-secondary ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
            {description}
          </p>

          {(primaryCTA || secondaryCTA) && (
            <div className={`mt-10 flex flex-col gap-4 sm:flex-row ${centered ? "sm:justify-center" : ""}`}>
              {primaryCTA && (
                <Button href={primaryCTA.href}>{primaryCTA.label}</Button>
              )}
              {secondaryCTA && (
                <Button href={secondaryCTA.href} variant="secondary">
                  {secondaryCTA.label}
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
