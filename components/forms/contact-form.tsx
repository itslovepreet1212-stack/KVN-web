"use client";

import Script from "next/script";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { submitContact } from "@/app/contact/actions";
import { site } from "@/content/site";
import {
  contactTopics,
  initialContactState,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";

type ContactFormProps = {
  emailConfigured: boolean;
  turnstileSiteKey: string;
  mailtoFallback: string;
};

type TurnstileOptions = {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  theme: "dark" | "light";
};

type TurnstileApi = {
  render: (node: HTMLElement, options: TurnstileOptions) => string;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const labelClass = "label mb-2 block text-steel-ink";
const controlClass =
  "min-h-12 w-full rounded-control border border-paper-line bg-paper-bright px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-steel-ink focus:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
const errorClass = "mt-2 text-sm text-signal";

export function ContactForm({
  emailConfigured,
  turnstileSiteKey,
  mailtoFallback,
}: ContactFormProps) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitContact,
    initialContactState,
  );
  const [verifyError, setVerifyError] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (!turnstileSiteKey || !containerRef.current || !window.turnstile) return;
    if (widgetId.current) return;
    widgetId.current = window.turnstile.render(containerRef.current, {
      sitekey: turnstileSiteKey,
      theme: "light",
      callback: () => setVerifyError(""),
      "expired-callback": () => setVerifyError("Verification expired. Please verify again."),
      "error-callback": () => setVerifyError("Verification failed. Please try again."),
    });
  }, [turnstileSiteKey]);

  useEffect(() => {
    renderWidget();
    return () => {
      widgetId.current = null;
    };
  }, [renderWidget]);

  const values = state.values;
  // Remounting with a key applies the values returned by the server without
  // an effect-driven setState, which React 19 lint rules disallow.
  const keyFor = (field: keyof ContactValues) => `${field}-${values?.[field] ?? ""}`;
  const errorFor = (field: keyof NonNullable<ContactState["errors"]>) => state.errors?.[field];

  return (
    <div className="rounded-card border border-paper-line bg-paper-bright p-6 md:p-9">
      {!emailConfigured && (
        <div className="mb-8 border-l-2 border-amber bg-paper px-5 py-4 text-sm leading-relaxed text-ink">
          <p>
            Email sending is not connected yet. Submitting this form will not send a
            message — you will get a prefilled email link instead.
          </p>
          <a
            href={mailtoFallback}
            className="mt-3 inline-flex min-h-11 items-center text-ink underline decoration-signal decoration-1 underline-offset-4 hover:text-signal"
          >
            Open the email now
          </a>
        </div>
      )}

      <form action={formAction} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Name
            </label>
            <input
              key={keyFor("name")}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              defaultValue={values?.name ?? ""}
              aria-invalid={Boolean(errorFor("name"))}
              aria-describedby={errorFor("name") ? "contact-name-error" : undefined}
              className={controlClass}
              placeholder="Your name"
            />
            {errorFor("name") && (
              <p id="contact-name-error" className={errorClass}>
                {errorFor("name")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email
            </label>
            <input
              key={keyFor("email")}
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              defaultValue={values?.email ?? ""}
              aria-invalid={Boolean(errorFor("email"))}
              aria-describedby={errorFor("email") ? "contact-email-error" : undefined}
              className={controlClass}
              placeholder="you@company.com"
            />
            {errorFor("email") && (
              <p id="contact-email-error" className={errorClass}>
                {errorFor("email")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              Phone <span className="normal-case tracking-normal text-steel-ink">(optional)</span>
            </label>
            <input
              key={keyFor("phone")}
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              defaultValue={values?.phone ?? ""}
              aria-invalid={Boolean(errorFor("phone"))}
              aria-describedby={errorFor("phone") ? "contact-phone-error" : undefined}
              className={controlClass}
              placeholder="(000) 000-0000"
            />
            {errorFor("phone") && (
              <p id="contact-phone-error" className={errorClass}>
                {errorFor("phone")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-topic" className={labelClass}>
              Topic
            </label>
            <select
              key={keyFor("topic")}
              id="contact-topic"
              name="topic"
              required
              defaultValue={values?.topic ?? ""}
              aria-invalid={Boolean(errorFor("topic"))}
              aria-describedby={errorFor("topic") ? "contact-topic-error" : undefined}
              className={controlClass}
            >
              <option value="" disabled>
                Choose one
              </option>
              {contactTopics.map((topic) => (
                <option key={topic.value} value={topic.value}>
                  {topic.label}
                </option>
              ))}
            </select>
            {errorFor("topic") && (
              <p id="contact-topic-error" className={errorClass}>
                {errorFor("topic")}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            key={keyFor("message")}
            id="contact-message"
            name="message"
            rows={7}
            maxLength={4000}
            required
            defaultValue={values?.message ?? ""}
            aria-invalid={Boolean(errorFor("message"))}
            aria-describedby={errorFor("message") ? "contact-message-error" : undefined}
            className={`${controlClass} min-h-40 resize-y`}
            placeholder="Pickup and delivery points, dates, or your question."
          />
          {errorFor("message") && (
            <p id="contact-message-error" className={errorClass}>
              {errorFor("message")}
            </p>
          )}
        </div>

        {/* Hidden spam trap. Humans never see or focus it. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="h-px w-px"
            defaultValue=""
          />
        </div>

        {turnstileSiteKey && (
          <div ref={containerRef} data-sitekey={turnstileSiteKey} />
        )}

        {verifyError && <p className={errorClass}>{verifyError}</p>}

        {turnstileSiteKey && (
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onLoad={renderWidget}
            onError={() => setVerifyError("Verification could not load. Use the phone or email link instead.")}
          />
        )}

        <div className="flex flex-col gap-4 border-t border-paper-line pt-7 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={pending}
            aria-busy={pending}
            className="inline-flex min-h-12 items-center justify-center rounded-control bg-signal px-7 text-sm font-semibold text-white transition-colors duration-150 hover:bg-signal-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send message"}
          </button>
          <p className="text-sm text-steel-ink">Or call {site.phone.display}.</p>
        </div>

        {state.status !== "idle" && (
          <div
            role={state.status === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`border-l-2 px-5 py-4 text-sm leading-relaxed ${
              state.status === "sent"
                ? "border-signal bg-paper text-ink"
                : "border-amber bg-paper text-ink"
            }`}
          >
            <p>{state.message}</p>
            {errorFor("form") && <p className="mt-2 text-signal">{errorFor("form")}</p>}
            {state.mailto && (
              <a
                href={state.mailto}
                className="mt-3 inline-flex min-h-11 items-center text-ink underline decoration-signal decoration-1 underline-offset-4 hover:text-signal"
              >
                Open a prefilled email
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
