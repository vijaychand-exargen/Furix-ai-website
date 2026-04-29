"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("[furix] route error:", error);
    }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(224,40,46,0.10), transparent 70%)",
        }}
      />
      <div className="text-center max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
          Something broke
        </p>
        <h1 className="mt-4 text-[40px] sm:text-[52px] font-semibold tracking-[-0.02em] text-fg leading-[1.05]">
          We hit an unexpected error.
        </h1>
        <p className="mt-5 text-[16px] text-fg-muted leading-relaxed">
          Our team has been notified. You can retry the page or head back to the
          homepage while we sort it out.
        </p>
        {error?.digest && (
          <p className="mt-4 font-mono text-[11px] text-fg-subtle tabular">
            ref · {error.digest}
          </p>
        )}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center rounded-md bg-brand-red text-white text-sm font-medium px-5 py-3 transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-border-default text-fg-muted text-sm font-medium px-5 py-3 transition-colors duration-[var(--dur-default)] hover:text-fg hover:border-border-strong"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
