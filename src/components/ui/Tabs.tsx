"use client";

import { useState } from "react";

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

export default function Tabs({ tabs, className = "" }: TabsProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={className}>
      <div className="flex gap-1 rounded-lg border border-border-custom/50 bg-bg-secondary/30 p-1">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
              active === i
                ? "bg-accent-cyan/10 text-accent-cyan"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-6">{tabs[active].content}</div>
    </div>
  );
}
