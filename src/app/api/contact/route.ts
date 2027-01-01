import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isHoneypotTriggered, validateContact, type ContactPayload } from "@/lib/validation";

export const runtime = "nodejs";

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      cache: "no-store",
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function deliver(payload: ContactPayload): Promise<"email" | "webhook" | "mailto"> {
  const subject = `Portfolio enquiry from ${payload.name}`;
  const body = [`Name: ${payload.name}`, `Email: ${payload.email}`, "", payload.message].join("\n");

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (resendKey && toEmail) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: payload.email,
        subject,
        text: body,
      }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Email provider rejected the message");
    return "email";
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
      }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Webhook rejected the message");
    return "webhook";
  }

  return "mailto";
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let payload: Partial<ContactPayload>;
  try {
    payload = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot: acknowledge silently so automated submissions get no signal.
  if (isHoneypotTriggered(payload)) {
    return NextResponse.json({ ok: true, delivery: "dropped" });
  }

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && !(await verifyTurnstile(payload.turnstileToken ?? "", ip))) {
    return NextResponse.json(
      { ok: false, errors: { form: "Verification failed. Please try again." } },
      { status: 400 },
    );
  }

  const clean: ContactPayload = {
    name: (payload.name ?? "").trim(),
    email: (payload.email ?? "").trim(),
    message: (payload.message ?? "").trim(),
    website: "",
    startedAt: payload.startedAt ?? Date.now(),
  };

  try {
    const delivery = await deliver(clean);
    const mailto = `mailto:nwakoruche192@gmail.com?subject=${encodeURIComponent(
      `Portfolio enquiry from ${clean.name}`,
    )}&body=${encodeURIComponent(`Name: ${clean.name}\nEmail: ${clean.email}\n\n${clean.message}`)}`;

    return NextResponse.json({ ok: true, delivery, mailto });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Could not send right now. Please email me directly instead.",
      },
      { status: 502 },
    );
  }
}
