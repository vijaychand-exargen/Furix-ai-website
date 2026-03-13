"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const ThreatSphere = dynamic(() => import("./ThreatSphere"), {
  ssr: false,
  loading: () => <div className="hero-fallback h-full w-full" />,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* 3D Background - full bleed */}
      <div className="absolute inset-0 z-0">
        <ThreatSphere />
      </div>

      {/* Subtle radial overlay for depth */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_80%_50%,transparent_30%,var(--bg-primary)_75%)]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-bg-primary via-transparent to-bg-primary/60" />

      {/* Content - centered, wide */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-block rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-1.5">
            <span className="font-mono text-xs tracking-wider text-accent-cyan">
              AI-POWERED CYBERSECURITY
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-text-primary md:text-6xl lg:text-7xl">
            Your Network Sees Threats.{" "}
            <span className="text-accent-cyan glow-cyan-text">
              We See Through Them.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-secondary">
            Agentless scanning. Autonomous AI. From first scan to full
            protection in minutes, not months.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-lg bg-accent-cyan px-6 py-3 text-base font-semibold text-bg-primary transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
            >
              Request Early Access
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-border-custom px-6 py-3 text-base font-medium text-text-secondary transition-all hover:border-text-secondary hover:text-text-primary"
            >
              See How It Works
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
