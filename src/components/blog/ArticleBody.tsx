import Image from "next/image";
import { ActionList } from "./ActionList";
import { Callout } from "./Callout";
import { Pullquote } from "./Pullquote";
import type { Block } from "@/lib/blog";

interface Props {
  blocks: Block[];
}

export function ArticleBody({ blocks }: Props) {
  return (
    <div className="space-y-0">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p
                key={i}
                className="text-[16px] sm:text-[17px] leading-[1.8] text-fg-muted mb-5 last:mb-0"
              >
                {block.text}
              </p>
            );

          case "h2":
            return (
              <h2
                key={i}
                id={block.id}
                className="mt-12 mb-4 text-[22px] sm:text-[26px] font-semibold tracking-[-0.015em] leading-[1.2] text-fg scroll-mt-28 border-t border-border-subtle pt-10 first:border-0 first:pt-0"
              >
                {block.text}
              </h2>
            );

          case "h3":
            return (
              <h3
                key={i}
                id={block.id}
                className="mt-8 mb-3 text-[18px] sm:text-[20px] font-semibold tracking-[-0.012em] leading-[1.3] text-fg scroll-mt-28"
              >
                {block.text}
              </h3>
            );

          case "figure":
            return (
              <figure key={i} className="my-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border-subtle">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-center font-mono text-[11px] leading-relaxed text-fg-subtle tracking-[0.02em]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "pullquote":
            return <Pullquote key={i} text={block.text} attribution={block.attribution} />;

          case "actions":
            return <ActionList key={i} items={block.items} />;

          case "callout":
            return <Callout key={i} tone={block.tone} title={block.title} text={block.text} />;

          case "note":
            return (
              <div
                key={i}
                className="my-6 flex gap-3 rounded-lg border border-dashed border-border-default bg-surface-1/50 p-4"
              >
                <span className="mt-0.5 shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-brand-red leading-none pt-0.5">
                  Subscriber
                </span>
                <p className="text-[13px] leading-relaxed text-fg-muted">{block.text}</p>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
