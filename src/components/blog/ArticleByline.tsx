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
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-y border-border-subtle py-5">
      <div className="flex items-center gap-3">
        <AuthorAvatar initials={author.initials} />
        <div className="leading-tight">
          <div className="text-sm text-fg font-medium">{author.name}</div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle mt-0.5">
            {author.role}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.14em]">
        <BylineMeta label="Published" value={formatDate(publishedAt)} />
        {updatedAt && <BylineMeta label="Updated" value={formatDateTime(updatedAt)} />}
        <BylineMeta label="Read" value={readTime} />
      </div>
    </div>
  );
}

function BylineMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col leading-none">
      <span className="text-fg-subtle">{label}</span>
      <span className="text-fg mt-1.5">{value}</span>
    </div>
  );
}
