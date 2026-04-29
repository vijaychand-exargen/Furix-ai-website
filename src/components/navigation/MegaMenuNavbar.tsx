"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MEGA_MENU, UTILITY_LINKS } from "@/lib/navigation";
import MegaMenuPanel from "./MegaMenuPanel";
import MobileNav from "./MobileNav";

export default function MegaMenuNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  function handleMouseEnter(label: string) {
    clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  }

  function handleMouseLeave() {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  }

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-[28px] left-0 right-0 z-50 transition-all duration-300 border-b ${
          activeMenu
            ? "bg-surface-0 border-border-default"
            : scrolled
              ? "bg-surface-0/85 backdrop-blur-xl border-border-subtle"
              : "bg-gradient-to-b from-surface-0 to-surface-0/80 border-transparent"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-6 transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`}>
          <Link href="/" className="relative flex items-center group">
            {/* Outer ambient red glow — separates the dark JPEG logo from
                the dark navbar. Always visible, intensifies on hover. */}
            <span
              aria-hidden
              className="absolute inset-0 -z-10 opacity-90 group-hover:opacity-100 transition-opacity duration-[var(--dur-default)]"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at center, rgba(224,40,46,0.65), rgba(224,40,46,0.25) 40%, transparent 75%)",
                filter: "blur(24px)",
              }}
            />
            {/* Tight red rim glow right at the logo edge */}
            <span
              aria-hidden
              className="absolute inset-2 -z-10 rounded-lg opacity-70 group-hover:opacity-100 transition-opacity duration-[var(--dur-default)]"
              style={{
                boxShadow:
                  "0 0 24px 4px rgba(224,40,46,0.45), inset 0 0 12px rgba(224,40,46,0.20)",
              }}
            />
            <Image
              src="/furix-logo-2026.jpeg"
              alt="Furix AI"
              width={1122}
              height={1402}
              className={`relative w-auto rounded-lg transition-all duration-300 [filter:brightness(1.08)_contrast(1.06)] ${scrolled ? "h-20" : "h-32"}`}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {MEGA_MENU.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-[var(--dur-default)] ${
                    activeMenu === item.label || pathname.startsWith(item.href)
                      ? "text-fg"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-[var(--dur-default)] ${
                      activeMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                </Link>
              </div>
            ))}

            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-[var(--dur-default)] ${
                  pathname === link.href
                    ? "text-fg"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#cta"
              className="ml-4 inline-flex items-center rounded-md border border-brand-red bg-brand-red px-5 py-2 text-sm font-medium text-white transition-[background,box-shadow] duration-[var(--dur-default)] ease-[var(--ease-out-expo)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
            >
              Request Early Access
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-fg-muted hover:text-fg lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Desktop Mega Menu Panels */}
        <AnimatePresence>
          {activeMenu && (
            <MegaMenuPanel
              item={MEGA_MENU.find((m) => m.label === activeMenu)!}
              onMouseEnter={() => handleMouseEnter(activeMenu)}
            />
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scrim behind mega menu */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 bg-bg-primary/60 backdrop-blur-sm"
            onMouseEnter={handleMouseLeave}
          />
        )}
      </AnimatePresence>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
