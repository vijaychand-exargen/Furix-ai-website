import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Early-access waitlist endpoint.
 *
 * Logs each submission to the function logs so we can capture interest while
 * the real backend is being wired up. Replace the body of `captureLead` with a
 * Resend / HubSpot / Mailchimp / Notion call when ready. Returns success to
 * the user as long as the email is well-formed.
 */
async function captureLead(email: string) {
  // eslint-disable-next-line no-console
  console.log("[furix:waitlist]", { email, ts: new Date().toISOString() });
  // TODO: integrate real backend before scaling traffic.
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as { email?: unknown };
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await captureLead(email);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
