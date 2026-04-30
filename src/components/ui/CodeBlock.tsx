"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({ code, language, filename, showLineNumbers = false, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }

  const lines = code.split("\n");

  return (
    <div
      className={cn(
        "group relative rounded-[var(--radius-lg)] border border-border-subtle bg-surface-1 overflow-hidden",
        className
      )}
    >
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-border-subtle bg-surface-2/40 px-4 py-2">
          <div className="flex items-center gap-3 font-mono text-[11px] text-fg-subtle">
            {filename && <span className="text-fg-muted">{filename}</span>}
            {language && (
              <span className="rounded-[var(--radius-xs)] bg-surface-3 px-1.5 py-0.5 uppercase tracking-[0.08em]">
                {language}
              </span>
            )}
          </div>
          <button
            onClick={copy}
            className="flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1 text-[11px] text-fg-subtle transition-colors duration-[var(--dur-micro)] hover:bg-surface-3 hover:text-fg"
            aria-label="Copy code"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span className="font-mono">{copied ? "copied" : "copy"}</span>
          </button>
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-fg/90">
        <code>
          {showLineNumbers
            ? lines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="select-none w-8 shrink-0 text-fg-subtle/60 tabular">{i + 1}</span>
                  <span className="flex-1">{line || " "}</span>
                </div>
              ))
            : code}
        </code>
      </pre>
    </div>
  );
}
