"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  items: { question: string; answer: string }[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border border-border-custom/50 bg-bg-secondary/30"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between p-5 text-left"
          >
            <span className="pr-4 font-display text-base font-semibold text-text-primary">
              {item.question}
            </span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-text-secondary transition-transform duration-200 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === i && (
            <div className="border-t border-border-custom/30 px-5 pb-5 pt-4">
              <p className="text-sm leading-relaxed text-text-secondary">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
