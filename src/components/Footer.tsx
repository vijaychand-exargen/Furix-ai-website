import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-border-custom/50 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-8">
        <div>
          <Image
            src="/furix-logo-2026.jpeg"
            alt="Furix AI"
            width={1122}
            height={1402}
            className="h-16 w-auto mix-blend-lighten"
          />
        </div>

        <div className="flex items-center gap-6">
          <a
            href="mailto:hello@furix.ai"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            hello@furix.ai
          </a>
          <a
            href="https://twitter.com/furixai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Twitter
          </a>
          <a
            href="https://linkedin.com/company/furixai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            LinkedIn
          </a>
        </div>

        <p className="text-xs text-text-secondary/50">
          &copy; {new Date().getFullYear()} Furix AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
