"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { FurixStamp } from "./FurixStamp";

type FormState = "idle" | "submitting" | "success" | "error";

export function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting" || state === "success") return;

    setState("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "furix-feed" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setState("error");
        return;
      }
      setState("success");
      setEmail("");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setState("error");
    }
  }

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
        <form
          onSubmit={onSubmit}
          className="flex flex-col sm:flex-row gap-2 md:flex-col md:gap-2 md:items-stretch"
          aria-live="polite"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state === "error") setState("idle");
            }}
            disabled={state === "submitting" || state === "success"}
            className="rounded-md border border-border-default bg-surface-0 px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus-ring focus:border-brand-red/50 md:w-72 disabled:opacity-60"
            required
          />
          <button
            type="submit"
            disabled={state === "submitting" || state === "success"}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red text-white text-sm font-medium px-5 py-3 transition-[background,box-shadow] duration-[var(--dur-default)] hover:bg-brand-red-strong hover:shadow-[0_0_24px_rgba(224,40,46,0.35)] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {state === "submitting" && (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Subscribing
              </>
            )}
            {state === "success" && (
              <>
                <Check className="h-4 w-4" /> Subscribed
              </>
            )}
            {(state === "idle" || state === "error") && (
              <>
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          {state === "error" && (
            <p className="text-[12px] text-brand-red md:max-w-72" role="alert">
              {errorMsg}
            </p>
          )}
          {state === "success" && (
            <p className="text-[12px] text-fg-muted md:max-w-72">
              Thanks — we&apos;ll be in touch.
            </p>
          )}
        </form>
      </div>
    </aside>
  );
}
