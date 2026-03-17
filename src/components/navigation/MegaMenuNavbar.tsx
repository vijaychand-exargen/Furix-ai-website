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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          activeMenu
            ? "bg-bg-primary border-b border-border-custom/50"
            : scrolled
              ? "glass border-b border-border-custom/50"
              : "bg-transparent"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-2 py-4 lg:px-4">
          <Link href="/" className="flex items-center -ml-2">
            <Image
              src="/furix-logo-new.jpeg"
              alt="Furix AI"
              width={160}
              height={53}
              className="h-[88px] w-auto mix-blend-lighten"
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
                  className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    activeMenu === item.label || pathname.startsWith(item.href)
                      ? "text-white"
                      : "text-text-secondary hover:text-white"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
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
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="#cta"
              className="ml-4 rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 px-5 py-2 text-sm font-medium text-accent-cyan transition-all hover:bg-accent-cyan/20"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-text-secondary hover:text-text-primary lg:hidden"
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
