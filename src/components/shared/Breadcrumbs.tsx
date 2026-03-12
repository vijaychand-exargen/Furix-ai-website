"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

function formatSegment(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((segment, i) => ({
    label: formatSegment(segment),
    href: "/" + segments.slice(0, i + 1).join("/"),
  }));

  return (
    <nav className="mx-auto max-w-7xl px-6 pt-24 lg:px-8">
      <ol className="flex items-center gap-1 text-sm">
        <li>
          <Link href="/" className="text-text-secondary hover:text-text-primary transition-colors">
            Home
          </Link>
        </li>
        {crumbs.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 text-text-secondary/50" />
            {i === crumbs.length - 1 ? (
              <span className="text-text-primary">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="text-text-secondary hover:text-text-primary transition-colors">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
