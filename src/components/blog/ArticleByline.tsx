import { AuthorAvatar } from "./AuthorAvatar";
import { formatDate, formatDateTime } from "@/lib/blog";
import type { Author } from "@/lib/blog";

interface Props {
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
}

export function ArticleByline({ author, publishedAt, updatedAt, readTime }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-y border-border-subtle py-4">
      {/* Author */}
      <div className="flex items-center gap-3">
        <AuthorAvatar initials={author.initials} size="md" />
        <div className="leading-tight">
          <div className="text-[13px] font-semibold text-fg">{author.name}</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle mt-0.5">
            {author.role}
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.13em] text-fg-subtle">
        <span>
          <span className="text-fg-subtle/60 mr-1.5">Published</span>
          <span className="text-fg-muted">{formatDate(publishedAt)}</span>
        </span>
        {updatedAt && (
          <span>
            <span className="text-fg-subtle/60 mr-1.5">Updated</span>
            <span className="text-fg-muted">{formatDateTime(updatedAt)}</span>
          </span>
        )}
        <span className="flex items-center gap-1.5">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.25" />
            <path d="M6 3.5V6.5L7.5 8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {readTime}
        </span>
      </div>
    </div>
  );
}
