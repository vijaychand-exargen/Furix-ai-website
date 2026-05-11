"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import Globe from "./Globe";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden flex items-center">
      {/* === Atmosphere === */}
      <div aria-hidden className="absolute inset-0 grid-pattern-fade opacity-[0.45]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 75% 50%, rgba(201,27,33,0.09), transparent 70%)",
        }}
      />
      {/* Warm peach wash — molten accent across the top-right */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 35% at 85% 15%, rgba(232,97,26,0.07), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface-0 to-transparent"
      />

      {/* === Content === */}
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8 pt-36 pb-24">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1.1fr_1fr] items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-2/40 px-3 py-1.5 backdrop-blur-sm">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-brand-red" />
                <span className="absolute inset-0 rounded-full bg-brand-red opacity-70 pulse-ring" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                AI-Powered Cybersecurity
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="mt-7 text-[44px] sm:text-[56px] lg:text-[72px] font-semibold tracking-[-0.025em] leading-[1.04] text-fg"
            >
              Your Network Sees Threats.
              <br />
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute -inset-x-2 -inset-y-1 -z-10 blur-2xl opacity-30"
                  style={{ background: "rgba(201,27,33,0.28)" }}
                />
                <span className="bg-gradient-to-r from-brand-red-strong via-brand-red to-brand-red-strong bg-clip-text text-transparent">
                  We See Through Them.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
              className="mt-6 max-w-xl text-[17px] sm:text-lg leading-relaxed text-fg-muted"
            >
              Agentless scanning. Autonomous AI. From first scan to full protection in minutes, not months.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.22 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button size="lg" href="/#cta" iconRight={<ArrowRight className="h-4 w-4" />}>
                Request Early Access
              </Button>
              <Button size="lg" variant="outline" href="#how-it-works">
                See How It Works
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-fg-subtle font-mono text-[11px] uppercase tracking-[0.12em]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-success" />
                On-prem deploy
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-success" />
                No agents
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-success" />
                Maps to 25+ frameworks
              </span>
            </motion.div>
          </motion.div>

          <Globe />
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <Link
            href="#how-it-works"
            className="flex flex-col items-center gap-2 text-fg-subtle hover:text-fg transition-colors duration-[var(--dur-default)]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Scroll</span>
            <span className="h-8 w-px bg-gradient-to-b from-fg-subtle to-transparent" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
