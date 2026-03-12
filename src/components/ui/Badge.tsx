interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "amber" | "green" | "red";
  className?: string;
}

const variants = {
  cyan: "border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan",
  amber: "border-accent-amber/20 bg-accent-amber/5 text-accent-amber",
  green: "border-accent-green/20 bg-accent-green/5 text-accent-green",
  red: "border-accent-red/20 bg-accent-red/5 text-accent-red",
};

export default function Badge({ children, variant = "cyan", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
