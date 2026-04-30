import Image from "next/image";
import { CategoryTag } from "./CategoryTag";
import { FurixStamp } from "./FurixStamp";
import type { Article } from "@/lib/blog";

interface Props {
  article: Article;
}

export function ArticleMasthead({ article }: Props) {
  return (
    <header className="relative overflow-hidden">
      {/* Atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(224,40,46,0.18), transparent 65%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-fade opacity-[0.10]" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8 pt-44 pb-12">
        {/* Brand stamp + classification chips */}
        <div className="flex items-center justify-between">
          <FurixStamp />
          <div className="hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
            {article.classification && (
              <span className="rounded-sm border border-border-default px-2 py-1 text-fg-muted">
                {article.classification}
              </span>
            )}
            {article.intelCode && (
              <span className="rounded-sm border border-brand-red/40 bg-brand-red/5 px-2 py-1 text-brand-red">
                {article.intelCode}
              </span>
            )}
          </div>
        </div>

        {/* Eyebrow */}
        <div className="mt-12 flex items-baseline gap-3">
          <span className="h-px w-8 bg-brand-red" />
          <CategoryTag category={article.category} />
        </div>

        {/* Title */}
        <h1 className="mt-5 text-[36px] sm:text-[44px] lg:text-[56px] font-semibold tracking-[-0.022em] leading-[1.05] text-fg">
          {article.title}
        </h1>

        {/* Description */}
        <p className="mt-6 text-[18px] leading-relaxed text-fg-muted max-w-3xl">
          {article.description}
        </p>
      </div>

      {/* Hero image with corner ticks */}
      <div className="mx-auto max-w-6xl px-6 lg:px-8 pb-12">
        <div className="relative aspect-[16/7] overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle">
          <Image
            src={article.hero.src}
            alt={article.hero.alt}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
            priority
          />
          {/* Vignette overlay */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,15,0.0) 30%, rgba(10,10,15,0.7) 100%)",
            }}
          />
          {/* Corner brackets */}
          {[
            "top-3 left-3",
            "top-3 right-3",
            "bottom-3 left-3",
            "bottom-3 right-3",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute ${pos} h-3 w-3 border-brand-red ${
                pos.includes("left") ? "border-l" : "border-r"
              } ${pos.includes("top") ? "border-t" : "border-b"}`}
            />
          ))}
          {/* Watermark stamp */}
          <div className="absolute bottom-4 left-5">
            <FurixStamp size="sm" />
          </div>
          {/* Live indicator */}
          <div className="absolute top-4 right-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-brand-red" />
              <span className="absolute inset-0 rounded-full bg-brand-red opacity-70 pulse-ring" />
            </span>
            Live · Intelligence brief
          </div>
        </div>
      </div>
    </header>
  );
}
