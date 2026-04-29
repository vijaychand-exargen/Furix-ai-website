"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { MEGA_MENU, UTILITY_LINKS } from "@/lib/navigation";

interface MobileNavProps {
  onClose: () => void;
}

export default function MobileNav({ onClose }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 lg:hidden"
    >
      <div className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto border-l border-border-custom/50 bg-bg-primary"
      >
        <div className="px-6 pt-20 pb-8">
          <div className="space-y-1">
            {MEGA_MENU.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-text-primary"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 text-text-secondary transition-transform ${
                      expanded === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expanded === item.label && (
                  <div className="ml-3 space-y-1 border-l border-border-custom/30 pl-3">
                    {item.columns.flatMap((col) =>
                      col.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-4 border-t border-border-custom/30 pt-4">
              {UTILITY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 px-3">
              <Link
                href="/#cta"
                onClick={onClose}
                className="block w-full rounded-lg bg-brand-red px-5 py-3 text-center text-sm font-semibold text-white transition-all hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
              >
                Request Early Access
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
