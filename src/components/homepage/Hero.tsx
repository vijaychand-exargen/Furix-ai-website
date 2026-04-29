"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden flex items-center">
      {/* === Atmosphere === */}
      <div aria-hidden className="absolute inset-0 grid-pattern-fade opacity-[0.18]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 75% 50%, rgba(224,40,46,0.20), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/30 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface-0 to-transparent"
      />

      {/* === Content === */}
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8 pt-44 pb-24">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr] items-center">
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
                  className="absolute -inset-x-2 -inset-y-1 -z-10 blur-2xl opacity-50"
                  style={{ background: "rgba(224,40,46,0.35)" }}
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

          {/* Logo column — the anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.1 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Pulsing core glow — the fury */}
            <motion.div
              aria-hidden
              animate={{ opacity: [0.55, 0.85, 0.55], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
              className="absolute inset-0 -z-20"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(224,40,46,0.55) 0%, rgba(224,40,46,0.18) 35%, transparent 70%)",
                filter: "blur(50px)",
              }}
            />
            {/* Outer ambient haze */}
            <div
              aria-hidden
              className="absolute -inset-10 -z-30"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(224,40,46,0.20), transparent 60%)",
                filter: "blur(60px)",
              }}
            />
            {/* Concentric rings */}
            <div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 90, ease: "linear", repeat: Infinity }}
                className="h-[78%] w-[78%] rounded-full border border-brand-red/15"
                style={{ borderStyle: "dashed" }}
              />
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
              <div className="h-[96%] w-[96%] rounded-full border border-border-subtle" />
            </div>

            {/* Radar sweep — rotating conic gradient arc */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, ease: "linear", repeat: Infinity }}
                className="aspect-square w-[92%] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, transparent 70%, rgba(224,40,46,0.15) 80%, rgba(224,40,46,0.85) 96%, rgba(224,40,46,0) 100%)",
                  WebkitMaskImage:
                    "radial-gradient(circle, transparent 36%, black 40%, black 100%)",
                  maskImage:
                    "radial-gradient(circle, transparent 36%, black 40%, black 100%)",
                }}
              />
            </div>

            {/* Sonar pulse rings — 3 staggered */}
            {[0, 1.4, 2.8].map((delay, i) => (
              <div
                key={`sonar-${i}`}
                aria-hidden
                className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none"
              >
                <span
                  className="block aspect-square w-[44%] rounded-full border border-brand-red"
                  style={{
                    animation: `sonar-pulse 4.2s ease-out ${delay}s infinite`,
                  }}
                />
              </div>
            ))}

            {/* Threat detection blips — random scan markers */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none"
            >
              <div className="relative aspect-square w-[94%]">
                {[
                  { top: "15%", left: "88%", delay: 0.2 },
                  { top: "72%", left: "92%", delay: 1.1 },
                  { top: "8%", left: "22%", delay: 2.0 },
                  { top: "68%", left: "5%", delay: 2.9 },
                  { top: "38%", left: "3%", delay: 3.8 },
                  { top: "92%", left: "64%", delay: 4.7 },
                  { top: "48%", left: "96%", delay: 5.6 },
                  { top: "22%", left: "62%", delay: 6.5 },
                ].map((b, i) => (
                  <span
                    key={`blip-${i}`}
                    className="absolute h-1.5 w-1.5 rounded-full bg-brand-red"
                    style={{
                      top: b.top,
                      left: b.left,
                      animation: `threat-blip 7s ease-in-out ${b.delay}s infinite`,
                      boxShadow:
                        "0 0 10px rgba(224,40,46,0.95), 0 0 24px rgba(224,40,46,0.5)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Vertical scan-line — sweeps over the logo top to bottom */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none overflow-hidden"
            >
              <div className="relative aspect-square w-[80%] overflow-hidden">
                <span
                  className="absolute inset-x-0 h-[3px]"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(224,40,46,0.0) 10%, rgba(224,40,46,0.7) 50%, rgba(224,40,46,0.0) 90%, transparent 100%)",
                    boxShadow: "0 0 18px rgba(224,40,46,0.5)",
                    animation: "scan-line 6.5s ease-in-out infinite",
                  }}
                />
              </div>
            </div>

            {/* The logo itself — original JPEG with mix-blend-lighten so the black bg dissolves */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              className="relative"
            >
              <Image
                src="/furix-logo-2026.jpeg"
                alt="Furix AI"
                width={1122}
                height={1402}
                priority
                className="relative h-auto w-[74%] max-w-[460px] lg:max-w-[540px] mx-auto mix-blend-lighten drop-shadow-[0_0_80px_rgba(224,40,46,0.45)]"
              />
            </motion.div>

            {/* Caption */}
            <div className="absolute bottom-0 right-0 hidden lg:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                <span className="text-brand-red">/</span> v2.0 · Converged
              </div>
            </div>
          </motion.div>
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
