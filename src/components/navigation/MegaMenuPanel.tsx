"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { MegaMenuItem } from "@/lib/types";

interface MegaMenuPanelProps {
  item: MegaMenuItem;
  onMouseEnter: () => void;
}

export default function MegaMenuPanel({ item, onMouseEnter }: MegaMenuPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15 }}
      className="border-t border-border-custom/30"
      onMouseEnter={onMouseEnter}
    >
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className={`grid gap-8 ${item.columns.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"}`}>
          {item.columns.map((column) => (
            <div key={column.title}>
              <p className="mb-3 font-mono text-xs tracking-wider text-text-secondary/60 uppercase">
                {column.title}
              </p>
              <div className="space-y-1">
                {column.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group block rounded-lg px-3 py-2.5 transition-colors hover:bg-bg-secondary/50"
                  >
                    <p className="text-sm font-medium text-text-primary group-hover:text-accent-cyan transition-colors">
                      {link.label}
                    </p>
                    {link.description && (
                      <p className="mt-0.5 text-xs text-text-secondary">{link.description}</p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
