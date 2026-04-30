import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  caption?: string;
}

export function ArticleFigure({ src, alt, caption }: Props) {
  return (
    <figure className="my-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-md)] border border-border-subtle">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
