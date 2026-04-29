import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter subscription endpoint.
 *
 * Production wiring: drop in your email-service call here. The endpoint logs
 * the address to the Vercel function logs in the meantime so submissions are
 * still observable, and always returns success to the user. Replace the body
 * of `captureSubscriber` with a Resend / Mailchimp / SendGrid call when ready.
 */
async function captureSubscriber(email: string, source: string) {
  // eslint-disable-next-line no-console
  console.log("[furix:subscribe]", { email, source, ts: new Date().toISOString() });
  // TODO: integrate real email service (Resend/Mailchimp/etc.)
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      email?: unknown;
      source?: unknown;
    };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const source = typeof body.source === "string" ? body.source : "newsletter-inline";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await captureSubscriber(email, source);

    return NextResponse.json({ ok: true });
  } catch {
    // Never leak details. The form treats this as a generic failure.
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
