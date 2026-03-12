import { CheckCircle2, X } from "lucide-react";
import type { ComparisonFeature } from "@/lib/types";

interface ComparisonTableProps {
  features: ComparisonFeature[];
}

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <CheckCircle2 className="mx-auto h-5 w-5 text-accent-cyan" />
    ) : (
      <X className="mx-auto h-5 w-5 text-text-secondary/30" />
    );
  }
  return <span className="text-sm text-text-secondary">{value}</span>;
}

export default function ComparisonTable({ features }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border-custom/50">
            <th className="py-4 pr-4 text-left text-sm font-medium text-text-secondary">Feature</th>
            <th className="px-4 py-4 text-center text-sm font-medium text-text-secondary">Starter</th>
            <th className="px-4 py-4 text-center text-sm font-medium text-accent-cyan">Professional</th>
            <th className="px-4 py-4 text-center text-sm font-medium text-text-secondary">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, i) => (
            <tr key={i} className="border-b border-border-custom/20">
              <td className="py-4 pr-4 text-sm text-text-primary">{feature.name}</td>
              <td className="px-4 py-4 text-center">
                <CellValue value={feature.starter} />
              </td>
              <td className="px-4 py-4 text-center bg-accent-cyan/[0.02]">
                <CellValue value={feature.professional} />
              </td>
              <td className="px-4 py-4 text-center">
                <CellValue value={feature.enterprise} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
