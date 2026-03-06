"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`glass rounded-xl p-6 transition-all duration-300 hover:border-accent-cyan/20 hover:shadow-[0_0_30px_rgba(0,240,255,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}
