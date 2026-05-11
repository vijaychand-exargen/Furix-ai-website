import Link from "next/link";
import Image from "next/image";
import { FOOTER_SECTIONS } from "@/lib/navigation";

export default function FooterExpanded() {
  return (
    <footer className="border-t border-border-default bg-surface-1">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Top: Logo + Columns */}
        <div className="grid gap-12 md:grid-cols-6">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/furix-logo-2026.jpeg"
                alt="Furix AI"
                width={1122}
                height={1402}
                className="h-24 w-auto rounded-xl"
              />
            </Link>
            <p className="mt-3 text-sm text-text-secondary">
              AI-powered cybersecurity that thinks like an attacker.
            </p>
          </div>

          {/* Link Columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="mb-3 font-mono text-xs tracking-wider text-text-secondary/60 uppercase">
                {section.title}
              </p>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-custom/30 pt-8 md:flex-row">
          <p className="text-xs text-text-secondary/50">
            &copy; {new Date().getFullYear()} Furix AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="mailto:hello@furix.ai"
              className="text-xs text-text-secondary transition-colors hover:text-text-primary"
            >
              hello@furix.ai
            </a>
            <a
              href="https://twitter.com/furixai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-text-secondary transition-colors hover:text-text-primary"
            >
              Twitter
            </a>
            <a
              href="https://linkedin.com/company/furixai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-text-secondary transition-colors hover:text-text-primary"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
