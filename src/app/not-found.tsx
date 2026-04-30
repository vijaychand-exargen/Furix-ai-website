import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(224,40,46,0.12), transparent 70%)",
        }}
      />
      <div className="text-center max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-red">
          404 · not found
        </p>
        <h1 className="mt-4 text-[44px] sm:text-[56px] font-semibold tracking-[-0.022em] text-fg leading-[1.05]">
          Off the wire.
        </h1>
        <p className="mt-5 text-[16px] text-fg-muted leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Head back to the homepage or jump to the platform overview.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-brand-red text-white text-sm font-medium px-5 py-3 transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
          >
            Back to home
          </Link>
          <Link
            href="/platform"
            className="inline-flex items-center justify-center rounded-md border border-border-default text-fg-muted text-sm font-medium px-5 py-3 transition-colors duration-[var(--dur-default)] hover:text-fg hover:border-border-strong"
          >
            Explore the platform
          </Link>
        </div>
      </div>
    </div>
  );
}
