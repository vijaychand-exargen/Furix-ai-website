"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-surface-0/85 backdrop-blur-xl border-border-subtle"
          : "bg-gradient-to-b from-surface-0 to-surface-0/80 border-transparent"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8 transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`}>
        <a href="#" className="flex items-center">
          <Image
            src="/furix-logo-2026.jpeg"
            alt="Furix AI"
            width={1122}
            height={1402}
            className={`w-auto mix-blend-lighten transition-all duration-300 ${scrolled ? "h-16" : "h-28"}`}
            priority
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#cta"
            className="inline-flex items-center rounded-md border border-brand-red bg-brand-red px-5 py-2 text-sm font-medium text-white transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
          >
            Request Early Access
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
