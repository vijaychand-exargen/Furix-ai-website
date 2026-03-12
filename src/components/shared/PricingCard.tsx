import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { CheckCircle2 } from "lucide-react";
import type { PricingTier } from "@/lib/types";

export default function PricingCard({
  name,
  badge,
  price,
  period,
  description,
  features,
  cta,
  highlighted,
}: PricingTier) {
  return (
    <div
      className={`glass relative flex flex-col rounded-2xl p-8 ${
        highlighted ? "border-accent-cyan/30 shadow-[0_0_40px_rgba(0,240,255,0.08)]" : ""
      }`}
    >
      {badge && (
        <div className="mb-4">
          <Badge>{badge}</Badge>
        </div>
      )}
      <h3 className="font-display text-xl font-bold text-text-primary">{name}</h3>
      <p className="mt-2 text-sm text-text-secondary">{description}</p>

      <div className="mt-6 border-t border-border-custom/30 pt-6">
        <span className="font-display text-4xl font-bold text-text-primary">{price}</span>
        <span className="ml-1 text-sm text-text-secondary">{period}</span>
      </div>

      <ul className="mt-8 flex-1 space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          href={cta.href}
          variant={highlighted ? "primary" : "secondary"}
          className="w-full"
        >
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
