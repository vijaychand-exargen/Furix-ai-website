"use client";

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [latency, setLatency] = useState(142);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setLatency(138 + Math.floor(Math.random() * 14));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-surface-0/95 backdrop-blur-md border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-5 text-fg-subtle">
          <span className="flex items-center gap-1.5">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-success" />
              <span className="absolute inset-0 rounded-full bg-success opacity-70 pulse-ring" />
            </span>
            <span className="text-success">All systems nominal</span>
          </span>
          <span className="hidden sm:inline">v2.0.41</span>
          <span className="hidden md:inline">
            pipeline <span className="text-fg-muted tabular">{latency}</span>ms
          </span>
          <span className="hidden lg:inline">uptime 99.997%</span>
        </div>
        <div className="flex items-center gap-3 text-fg-subtle">
          <span className="hidden md:inline">3 active investigations</span>
          <a
            href="#"
            className="hover:text-fg transition-colors duration-[var(--dur-default)]"
          >
            Status →
          </a>
        </div>
      </div>
      {/* Scroll-progress hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-px bg-brand-red transition-[width] duration-75 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
