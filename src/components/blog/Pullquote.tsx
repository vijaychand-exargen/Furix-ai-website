interface Props {
  text: string;
  attribution: string;
}

export function Pullquote({ text, attribution }: Props) {
  return (
    <figure className="my-12 relative">
      {/* Red brackets */}
      <span aria-hidden className="absolute -top-1 -left-2 h-8 w-8 border-l-2 border-t-2 border-brand-red" />
      <span aria-hidden className="absolute -bottom-1 -right-2 h-8 w-8 border-r-2 border-b-2 border-brand-red" />

      <blockquote className="relative pl-6 pr-6 py-2">
        <p className="text-[20px] sm:text-[24px] font-medium leading-[1.4] tracking-[-0.012em] text-fg">
          &ldquo;{text}&rdquo;
        </p>
        <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
          — {attribution}
        </figcaption>
      </blockquote>
    </figure>
  );
}
