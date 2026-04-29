import { ActionList } from "./ActionList";
import { ArticleFigure } from "./ArticleFigure";
import { Callout } from "./Callout";
import { Pullquote } from "./Pullquote";
import type { Block } from "@/lib/blog";

interface Props {
  blocks: Block[];
}

export function ArticleBody({ blocks }: Props) {
  return (
    <div className="article-prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className="text-[17px] leading-[1.75] text-fg-muted mb-6">
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={block.id}
                className="mt-14 mb-6 text-[28px] sm:text-[32px] font-semibold tracking-[-0.014em] text-fg scroll-mt-32"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                id={block.id}
                className="mt-12 mb-5 text-[22px] sm:text-[24px] font-semibold tracking-[-0.012em] text-fg scroll-mt-32"
              >
                {block.text}
              </h3>
            );
          case "figure":
            return <ArticleFigure key={i} src={block.src} alt={block.alt} caption={block.caption} />;
          case "pullquote":
            return <Pullquote key={i} text={block.text} attribution={block.attribution} />;
          case "actions":
            return <ActionList key={i} items={block.items} />;
          case "callout":
            return <Callout key={i} tone={block.tone} title={block.title} text={block.text} />;
          case "note":
            return (
              <p
                key={i}
                className="my-6 rounded-[var(--radius-md)] border border-dashed border-border-default bg-surface-1/60 p-5 text-[14px] leading-relaxed text-fg-muted"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-red mr-2">
                  Subscriber
                </span>
                {block.text}
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
