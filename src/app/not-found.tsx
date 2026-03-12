import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-sm tracking-wider text-accent-cyan">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-text-primary md:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base text-text-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-accent-cyan px-6 py-3 text-base font-semibold text-bg-primary transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
