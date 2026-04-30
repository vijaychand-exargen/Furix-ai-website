interface Props {
  items: string[];
}

export function ActionList({ items }: Props) {
  return (
    <ol className="my-8 space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="group relative grid grid-cols-[44px_1fr] items-start gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface-1 p-5 transition-colors duration-[var(--dur-default)] hover:border-brand-red/40 hover:bg-surface-2"
        >
          <div className="font-mono text-[24px] font-medium text-brand-red leading-none tabular pt-0.5">
            {String(i + 1).padStart(2, "0")}
          </div>
          <p className="text-[15px] leading-relaxed text-fg">{item}</p>
        </li>
      ))}
    </ol>
  );
}
