"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";
import { MIN_FILL_MS } from "@/lib/validation";

type FieldName = "name" | "email" | "message";
type Status = "idle" | "submitting" | "success" | "error";

interface TurnstileApi {
  render: (
    container: string | HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const startedAt = useRef<number>(Date.now());
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const turnstileWidget = useRef<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName | "form", string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [delivery, setDelivery] = useState<string | null>(null);
  const [mailto, setMailto] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const renderTurnstile = () => {
    if (
      !TURNSTILE_SITE_KEY ||
      !window.turnstile ||
      !turnstileContainer.current ||
      turnstileWidget.current
    ) {
      return;
    }
    turnstileWidget.current = window.turnstile.render(turnstileContainer.current, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
    });
  };

  function validate(): Partial<Record<FieldName | "form", string>> {
    const next: Partial<Record<FieldName | "form", string>> = {};
    if (values.name.trim().length < 2 || values.name.trim().length > 80) {
      next.name = "Enter your name (2–80 characters).";
    }
    if (!EMAIL_RE.test(values.email.trim()) || values.email.trim().length > 160) {
      next.email = "Enter a valid email address.";
    }
    if (values.message.trim().length < 10 || values.message.trim().length > 2000) {
      next.message = "Write a message between 10 and 2,000 characters.";
    }
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setErrors({ form: "Please take a moment before sending your message." });
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setDelivery(null);
    setMailto(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: startedAt.current,
          turnstileToken,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        delivery?: string;
        mailto?: string;
        errors?: Partial<Record<FieldName | "form", string>>;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrors(
          data.errors ?? {
            form: data.error ?? "Something went wrong. Please try again.",
          },
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setDelivery(data.delivery ?? null);
      setMailto(data.mailto ?? null);
      if (data.delivery !== "mailto") {
        setValues({ name: "", email: "", message: "", website: "" });
        startedAt.current = Date.now();
      }
      if (turnstileWidget.current && window.turnstile) {
        window.turnstile.reset(turnstileWidget.current);
        setTurnstileToken("");
      }
    } catch {
      setErrors({
        form: "Network error. Please try again or email me directly.",
      });
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeading
        id="contact-title"
        index="06"
        label="Contact"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="editorial-serif italic text-accent">solid</span>.
          </>
        }
        description="Open to software engineering roles, freelance contracts, blockchain ecosystem work and hackathon collaborations."
      />

      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="editorial-serif text-3xl leading-snug text-paper">Direct channels</p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            The email below is the public address listed on the GitHub profile. Prefer a quick note
            about the role, project or protocol you have in mind.
          </p>

          <div className="mt-8 border-t border-[var(--hairline)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] py-5">
              <div>
                <p className="mono-label text-faint">EMAIL</p>
                <a
                  href={`mailto:${site.email}`}
                  className="focus-ring mt-1.5 inline-block font-mono text-sm text-paper transition-colors hover:text-accent sm:text-base"
                >
                  {site.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="focus-ring inline-flex items-center gap-1.5 border border-[var(--hairline)] px-3 py-2 font-mono text-[0.75rem] text-muted transition-colors hover:border-accent hover:text-accent"
                aria-label="Copy email address"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>

            <div className="border-b border-[var(--hairline)] py-5">
              <p className="mono-label text-faint">SOCIAL</p>
              <div className="mt-3">
                <SocialLinks variant="contact" />
              </div>
            </div>

            <div className="py-5">
              <p className="mono-label text-faint">RESPONSE EXPECTATION</p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                Messages are validated and spam-filtered server-side. When a mail delivery provider
                is not configured, the form hands off a pre-filled email to your mail app so nothing
                is silently lost.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-[var(--hairline)] bg-surface/50 p-6 sm:p-8">
          <div className="mb-7 flex items-center justify-between">
            <p className="mono-label text-accent">SEND A MESSAGE</p>
            <span className="mono-label text-faint">API / VALIDATED</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot: hidden from humans and assistive tech, catches naive bots. */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mono-label text-muted">
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your name"
                  className="focus-ring mt-2 w-full border border-[var(--hairline)] bg-ink px-4 py-3 text-[0.95rem] text-paper placeholder:text-faint"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1.5 text-[0.8125rem] text-accent">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="mono-label text-muted">
                  Email <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="you@example.com"
                  className="focus-ring mt-2 w-full border border-[var(--hairline)] bg-ink px-4 py-3 text-[0.95rem] text-paper placeholder:text-faint"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-1.5 text-[0.8125rem] text-accent">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mono-label text-muted">
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                placeholder="Tell me about the role, project or collaboration..."
                className="focus-ring mt-2 w-full resize-y border border-[var(--hairline)] bg-ink px-4 py-3 text-[0.95rem] text-paper placeholder:text-faint"
              />
              <div className="mt-1.5 flex justify-between">
                {errors.message ? (
                  <p id="contact-message-error" className="text-[0.8125rem] text-accent">
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <span className="font-mono text-[0.75rem] text-faint">
                  {values.message.length} / 2000
                </span>
              </div>
            </div>

            {TURNSTILE_SITE_KEY ? (
              <div>
                <div ref={turnstileContainer} />
                <Script
                  src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                  strategy="afterInteractive"
                  onLoad={renderTurnstile}
                />
              </div>
            ) : null}

            {errors.form ? (
              <p
                role="alert"
                className="border border-accent/40 bg-accent/10 px-4 py-3 text-[0.8125rem] text-accent"
              >
                {errors.form}
              </p>
            ) : null}

            {status === "success" ? (
              <div
                role="status"
                className="border border-sage/40 bg-sage/10 px-4 py-4 text-[0.8125rem] leading-relaxed text-paper"
              >
                {delivery === "mailto" ? (
                  <>
                    <p className="font-medium text-sage">Message validated.</p>
                    <p className="mt-1 text-muted">
                      Email delivery is not configured on this deployment — open your email app with
                      the message pre-filled:
                    </p>
                    {mailto ? (
                      <a
                        href={mailto}
                        className="focus-ring mono-label mt-3 inline-flex items-center gap-1.5 text-accent hover:text-paper"
                      >
                        Open email app <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </>
                ) : (
                  <p className="font-medium text-sage">
                    Message received. Thanks for reaching out — I&apos;ll reply as soon as I can.
                  </p>
                )}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="focus-ring mono-label inline-flex h-12 w-full items-center justify-center gap-2.5 bg-accent font-medium text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7"
            >
              {status === "submitting" ? "Sending..." : "Send message"}
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
