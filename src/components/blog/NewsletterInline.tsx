import { ArrowRight } from "lucide-react";
import { FurixStamp } from "./FurixStamp";

export function NewsletterInline() {
  return (
    <aside className="relative my-16 overflow-hidden rounded-[var(--radius-lg)] border border-border-default bg-surface-1 p-8 sm:p-10">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(224,40,46,0.20), transparent 65%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 grid-pattern opacity-[0.08]" />

      <div className="relative grid gap-6 md:grid-cols-[1fr_auto] items-center">
        <div>
          <FurixStamp size="sm" />
          <h3 className="mt-5 text-[28px] sm:text-[32px] font-semibold tracking-[-0.018em] text-fg leading-tight">
            Stay ahead of every zero-day.
          </h3>
          <p className="mt-3 text-[15px] text-fg-muted max-w-md leading-relaxed">
            CVE alerts, IOC feeds, and Furix threat intelligence delivered to your inbox before attackers act.
          </p>
        </div>
        <form className="flex flex-col sm:flex-row gap-2 md:flex-col md:gap-2 md:items-stretch">
          <input
            type="email"
            placeholder="you@company.com"
            className="rounded-md border border-border-default bg-surface-0 px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus-ring focus:border-brand-red/50 md:w-72"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red text-white text-sm font-medium px-5 py-3 transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)]"
          >
            Subscribe
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </aside>
  );
}
