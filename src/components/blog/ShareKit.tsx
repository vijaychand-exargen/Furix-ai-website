"use client";

import { useState } from "react";
import { Check, Copy, Download, Image as ImgIcon, Linkedin, Mail, Square, Twitter } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ArticleSummary } from "@/lib/blog";

interface Props {
  article: ArticleSummary;
}

export function ShareKit({ article }: Props) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const url = `https://furix.ai/resources/blogs/${article.slug}`;
  const ogImageUrl = `/resources/blogs/${article.slug}/opengraph-image`;
  const squareUrl = `/api/share/${article.slug}/square`;
  const storyUrl = `/api/share/${article.slug}/story`;
  const emailUrl = `/api/newsletter/${article.slug}`;

  const xPost = `🚨 New Furix Feed brief — ${article.title}\n\n${article.description}\n\n${url}\n\n#cybersecurity #threatintel #${article.category.toLowerCase().replace(/\s+/g, "")}`;

  const linkedInPost = `The Furix Feed just dropped a new intelligence brief.\n\n${article.title}\n\n${article.description}\n\nRead the full report → ${url}\n\n#Cybersecurity #ThreatIntelligence #SecurityResearch #CISO`;

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section className="relative my-16 overflow-hidden rounded-[var(--radius-lg)] border border-border-default bg-surface-1">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 100% 50%, rgba(224,40,46,0.12), transparent 65%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 grid-pattern opacity-[0.06]" />

      <div className="relative p-6 sm:p-8">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="h-px w-8 bg-brand-red" />
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">
            Share kit
          </p>
        </div>
        <h3 className="text-[24px] font-semibold tracking-[-0.014em] text-fg">
          Take this brief into the field.
        </h3>
        <p className="mt-2 text-[14px] text-fg-muted max-w-xl">
          Branded share cards for every channel — plus pre-formatted post copy. One click and you&apos;re live.
        </p>

        {/* Asset downloads */}
        <div className="mt-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle mb-3">
            Downloads
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <DownloadTile
              label="Open Graph"
              detail="1200 × 630 · LinkedIn / X / Slack"
              icon={<ImgIcon className="h-4 w-4" />}
              href={ogImageUrl}
              filename={`furix-feed-${article.slug}-og.png`}
            />
            <DownloadTile
              label="Square"
              detail="1080 × 1080 · Instagram feed"
              icon={<Square className="h-4 w-4" />}
              href={squareUrl}
              filename={`furix-feed-${article.slug}-square.png`}
            />
            <DownloadTile
              label="Story"
              detail="1080 × 1920 · IG / TikTok story"
              icon={<Square className="h-4 w-4 rotate-90 scale-y-[1.4]" />}
              href={storyUrl}
              filename={`furix-feed-${article.slug}-story.png`}
            />
            <DownloadTile
              label="Email HTML"
              detail="Ready for Mailchimp / Sendgrid"
              icon={<Mail className="h-4 w-4" />}
              href={emailUrl}
              filename={`furix-feed-${article.slug}.html`}
            />
          </div>
        </div>

        {/* Post copy */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <PostBlock
            label="X / Twitter"
            icon={<Twitter className="h-4 w-4" strokeWidth={1.6} />}
            text={xPost}
            keyId="x"
            copied={copiedKey === "x"}
            onCopy={() => copy("x", xPost)}
          />
          <PostBlock
            label="LinkedIn"
            icon={<Linkedin className="h-4 w-4" strokeWidth={1.6} />}
            text={linkedInPost}
            keyId="li"
            copied={copiedKey === "li"}
            onCopy={() => copy("li", linkedInPost)}
          />
        </div>

        {/* URL */}
        <div className="mt-5 flex items-center gap-3 rounded-md border border-border-subtle bg-surface-2 px-4 py-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle shrink-0">
            URL
          </span>
          <span className="font-mono text-[12px] text-fg-muted truncate flex-1">{url}</span>
          <button
            onClick={() => copy("url", url)}
            className="flex items-center gap-1.5 rounded-md border border-border-default px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
          >
            {copiedKey === "url" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span className="font-mono uppercase tracking-[0.10em]">
              {copiedKey === "url" ? "copied" : "copy"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

interface DownloadTileProps {
  label: string;
  detail: string;
  icon: React.ReactNode;
  href: string;
  filename: string;
}

function DownloadTile({ label, detail, icon, href, filename }: DownloadTileProps) {
  return (
    <a
      href={href}
      download={filename}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-3 rounded-md border border-border-default bg-surface-2 p-4 transition-[background,border-color] duration-[var(--dur-default)] hover:border-brand-red/40 hover:bg-surface-3"
    >
      <div className="grid place-items-center h-8 w-8 rounded-md bg-surface-1 border border-border-subtle text-fg-muted group-hover:text-brand-red group-hover:border-brand-red/30 transition-colors shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-fg">{label}</span>
          <Download className="h-3.5 w-3.5 text-fg-subtle group-hover:text-brand-red transition-colors" />
        </div>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.10em] text-fg-subtle leading-snug">
          {detail}
        </p>
      </div>
    </a>
  );
}

interface PostBlockProps {
  label: string;
  icon: React.ReactNode;
  text: string;
  keyId: string;
  copied: boolean;
  onCopy: () => void;
}

function PostBlock({ label, icon, text, copied, onCopy }: PostBlockProps) {
  return (
    <div className="rounded-md border border-border-default bg-surface-2 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          {icon}
          {label}
        </span>
        <button
          onClick={onCopy}
          className={cn(
            "flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--dur-default)]",
            copied
              ? "border-success/40 bg-success/10 text-success"
              : "border-border-default text-fg-muted hover:text-fg hover:border-border-strong"
          )}
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          <span className="font-mono uppercase tracking-[0.10em]">
            {copied ? "copied" : "copy"}
          </span>
        </button>
      </div>
      <pre className="p-4 font-mono text-[12px] leading-relaxed text-fg-muted whitespace-pre-wrap break-words max-h-[200px] overflow-y-auto">
        {text}
      </pre>
    </div>
  );
}
