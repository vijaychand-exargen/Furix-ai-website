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
          className="max-w-3xl"
        >
          <div className="mb-6 inline-block rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-5 py-2">
            <span className="font-mono text-sm tracking-wider text-accent-cyan">
              AI-POWERED CYBERSECURITY
            </span>
          </div>

          <h1 className="font-display text-6xl font-bold leading-[1.05] tracking-tight text-text-primary md:text-8xl lg:text-[6.5rem]">
            Your Network Sees Threats.{" "}
            <span className="text-accent-cyan glow-cyan-text">
              We See Through Them.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-relaxed text-text-secondary md:text-2xl">
            Agentless scanning. Autonomous AI. From first scan to full
            protection in minutes, not months.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-lg bg-accent-cyan px-8 py-4 text-lg font-semibold text-bg-primary transition-all hover:shadow-[0_0_40px_rgba(0,240,255,0.3)]"
            >
              Request Early Access
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-border-custom px-8 py-4 text-lg font-medium text-text-secondary transition-all hover:border-text-secondary hover:text-text-primary"
            >
              See How It Works
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
