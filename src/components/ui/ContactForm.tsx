"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CONTACT_LIMITS,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact";

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

// Cloudflare's public always-pass test key keeps local development working without an account.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<Turnstile> | null = null;
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

type Status = "idle" | "sending" | "sent";
const empty: ContactInput = { name: "", email: "", message: "" };

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [token, setToken] = useState<string | null>(null);
  const [captchaFailed, setCaptchaFailed] = useState(false);
  const [formEl, setFormEl] = useState<HTMLFormElement | null>(null);
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const uid = useId();
  const ids = (f: ContactField) => ({ input: `${uid}-${f}`, error: `${uid}-${f}-error` });

  // Load Turnstile only when the form gets close to the viewport.
  useEffect(() => {
    const el = formEl;
    if (!el) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        loadTurnstile()
          .then((ts) => {
            if (cancelled || !widgetEl.current || widgetId.current) return;
            widgetId.current = ts.render(widgetEl.current, {
              sitekey: SITE_KEY,
              theme: "dark",
              appearance: "interaction-only",
              action: "contact",
              callback: (t: string) => {
                setToken(t);
                setCaptchaFailed(false);
              },
              "expired-callback": () => setToken(null),
              "error-callback": () => {
                setToken(null);
                setCaptchaFailed(true);
              },
            });
          })
          .catch(() => !cancelled && setCaptchaFailed(true));
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [formEl]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (field: ContactField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const focusFirstError = (errs: ContactErrors) => {
    const first = (["name", "email", "message"] as const).find((f) => errs[f]);
    if (first) document.getElementById(ids(first).input)?.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const input = normalizeContact(values);
    const errs = validateContact(input);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    if (!token) {
      setFormError(
        captchaFailed
          ? `The spam check could not load. Email me at ${fallbackEmail} instead.`
          : "The spam check is still running. Try again in a moment.",
      );
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: honeypot.current?.value ?? "", turnstileToken: token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: ContactErrors };
      if (res.ok) {
        setStatus("sent");
        return;
      }
      if (data.fieldErrors) {
        setErrors(data.fieldErrors);
        focusFirstError(data.fieldErrors);
      }
      setFormError(data.error ?? `The message could not be sent. Email me at ${fallbackEmail} instead.`);
    } catch {
      setFormError(`You appear to be offline. Check your connection, or email me at ${fallbackEmail}.`);
    }
    setStatus("idle");
    setToken(null);
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setFormError(null);
    setToken(null);
    setStatus("idle");
  };

  const fieldClass = (invalid: boolean) =>
    `peer w-full border-b bg-transparent py-3 text-lg text-ticket placeholder:text-fog/60 transition-[border-color,box-shadow] focus:outline-none focus-visible:outline-none ${
      invalid
        ? "border-alert focus:shadow-[0_1px_0_0_var(--color-alert)]"
        : "border-rule hover:border-fog focus:border-amber focus:shadow-[0_1px_0_0_var(--color-amber)]"
    }`;

  const fade = {
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? undefined : { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="rounded-lg border border-rule bg-deck p-8 outline-none"
          {...fade}
        >
          <p className="font-display text-5xl font-bold leading-none text-ticket">Message sent</p>
          <p className="mt-4 max-w-[46ch] text-fog">
            Thanks, {normalizeContact(values).name.split(" ")[0]}. I will reply to{" "}
            <span className="text-ticket">{normalizeContact(values).email}</span>, usually within a couple of days.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex min-h-11 cursor-pointer items-center text-ticket underline decoration-rule underline-offset-4 hover:decoration-amber"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" ref={setFormEl} noValidate onSubmit={onSubmit} aria-label="Contact form" {...fade}>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {(
              [
                { field: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
                {
                  field: "email",
                  label: "Email",
                  type: "email",
                  autoComplete: "email",
                  placeholder: "you@company.com",
                },
              ] as const
            ).map(({ field, label, ...rest }) => (
              <div key={field}>
                <label htmlFor={ids(field).input} className="text-sm text-fog">
                  {label}
                </label>
                <input
                  id={ids(field).input}
                  name={field}
                  value={values[field]}
                  onChange={update(field)}
                  maxLength={CONTACT_LIMITS[field]}
                  aria-invalid={errors[field] ? true : undefined}
                  aria-describedby={errors[field] ? ids(field).error : undefined}
                  className={fieldClass(!!errors[field])}
                  spellCheck={field === "name" ? false : undefined}
                  {...rest}
                />
                {errors[field] && (
                  <p id={ids(field).error} className="mt-2 text-sm text-alert">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}

            <div className="sm:col-span-2">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={ids("message").input} className="text-sm text-fog">
                  Message
                </label>
                <span className="tabular text-xs text-fog" aria-hidden="true">
                  {values.message.length} / {CONTACT_LIMITS.message}
                </span>
              </div>
              <textarea
                id={ids("message").input}
                name="message"
                rows={5}
                value={values.message}
                onChange={update("message")}
                maxLength={CONTACT_LIMITS.message}
                placeholder="What are you working on, and how can I help?"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? ids("message").error : undefined}
                className={`${fieldClass(!!errors.message)} resize-y`}
              />
              {errors.message && (
                <p id={ids("message").error} className="mt-2 text-sm text-alert">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          {/* Honeypot for bots; hidden from people and assistive tech. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div ref={widgetEl} className="mt-6 empty:hidden" />

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-amber px-7 font-medium text-night transition-[transform,background-color,opacity] duration-300 hover:-translate-y-0.5 hover:bg-ticket disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {status === "sending" && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-night/30 border-t-night"
                />
              )}
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p className="text-sm text-fog">Protected by Cloudflare Turnstile. Your details are only used to reply.</p>
          </div>

          <p role="alert" className="mt-4 min-h-6 text-sm text-alert">
            {formError}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
