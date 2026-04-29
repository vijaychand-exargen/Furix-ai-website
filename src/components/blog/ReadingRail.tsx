"use client";

import { useEffect, useState } from "react";
import { Link2, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Block } from "@/lib/blog";

interface Props {
  blocks: Block[];
  url: string;
  title: string;
}

export function ReadingRail({ blocks, url, title }: Props) {
  const headings = blocks.flatMap((b) =>
    b.type === "h2" || b.type === "h3"
      ? [{ id: b.id, text: b.text, level: b.type }]
      : []
  );

  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }

  const shareEncoded = encodeURIComponent(url);
  const titleEncoded = encodeURIComponent(title);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-32 space-y-8">
        {headings.length > 0 && (
          <nav>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle mb-3">
              On this page
            </p>
            <ul className="space-y-2 border-l border-border-subtle">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className={cn(
                      "block -ml-px border-l pl-4 py-1 text-[12px] leading-snug transition-colors duration-[var(--dur-default)]",
                      activeId === h.id
                        ? "border-brand-red text-fg"
                        : "border-transparent text-fg-muted hover:text-fg hover:border-border-strong",
                      h.level === "h3" && "pl-7"
                    )}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle mb-3">
            Share
          </p>
          <div className="flex items-center gap-2">
            <a
              href={`https://twitter.com/intent/tweet?url=${shareEncoded}&text=${titleEncoded}`}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center h-9 w-9 rounded-md border border-border-default text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              aria-label="Share on X"
            >
              <Twitter className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareEncoded}`}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center h-9 w-9 rounded-md border border-border-default text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              aria-label="Share on LinkedIn"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <button
              onClick={copy}
              className="grid place-items-center h-9 w-9 rounded-md border border-border-default text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              aria-label="Copy link"
            >
              <Link2 className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
          {copied && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-success">
              Link copied
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
