"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { buildMailto, contactTopics, type ContactState, type ContactValues } from "@/lib/contact";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.email().max(254),
  phone: z.string().trim().max(40),
  topic: z.enum(["freight", "broker", "driving", "other"]),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(4000),
  /** Hidden spam trap — must be empty. */
  company: z.string().max(200),
  /** Created by the optional Cloudflare Turnstile widget. */
  cfTurnstileResponse: z.string().max(2000),
});

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

const topicLabel = (topic: string) =>
  contactTopics.find((item) => item.value === topic)?.label ?? "Website enquiry";

function contactSubject(values: ContactValues): string {
  return `Website enquiry — ${topicLabel(values.topic)}`;
}

function contactBody(values: ContactValues): string {
  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "not provided"}`,
    `Topic: ${topicLabel(values.topic)}`,
    "",
    values.message,
  ].join("\n");
}

function fallbackMailto(values: ContactValues, to: string): string {
  return buildMailto(to, contactSubject(values), contactBody(values));
}

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
  if (!token) return false;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    },
  );

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

/**
 * Accepts a contact enquiry, validates it, checks spam protection and
 * delivers it through Resend. Returns only what the form renders — never
 * raw provider payloads or personal data from other users.
 */
export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots that fill the hidden field get a quiet success and no email.
  if (text(formData, "company") !== "") {
    return { status: "sent", message: "Thanks — your message has been sent." };
  }

  const values: ContactValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    topic: text(formData, "topic"),
    message: text(formData, "message"),
  };

  const parsed = schema.safeParse({ ...values, company: "", cfTurnstileResponse: text(formData, "cf-turnstile-response") });

  if (!parsed.success) {
    const fields = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Check the highlighted fields.",
      errors: {
        name: fields.name?.[0],
        email: fields.email?.[0],
        phone: fields.phone?.[0],
        topic: fields.topic?.[0],
        message: fields.message?.[0],
      },
      values,
    };
  }

  const data = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const mailto = fallbackMailto(data, to);

  try {
    if (!(await verifyTurnstile(data.cfTurnstileResponse))) {
      return {
        status: "error",
        message: "Verification did not complete. Try again, or use the email link below.",
        errors: { form: "Cloudflare Turnstile verification failed." },
        mailto,
        values,
      };
    }
  } catch {
    return {
      status: "error",
      message: "Verification could not be completed. Use the email link below or call the desk.",
      errors: { form: "Verification service unavailable." },
      mailto,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  // Approved fallback: no provider configured means nothing is sent.
  if (!apiKey || !from) {
    return {
      status: "unconfigured",
      message: "Email delivery is not connected yet. No message was sent from this form — use the prefilled email link below, or call the desk.",
      mailto,
      values,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: contactSubject(data),
      text: contactBody(data),
    });

    if (error) {
      return {
        status: "error",
        message: "The email could not be sent. Use the prefilled email link below or call the desk.",
        errors: { form: "Email provider rejected the message." },
        mailto,
        values,
      };
    }

    return {
      status: "sent",
      message: "Thanks — your message has been sent. We will reply to the address you gave.",
    };
  } catch {
    return {
      status: "error",
      message: "The email could not be sent. Use the prefilled email link below or call the desk.",
      errors: { form: "Email provider unavailable." },
      mailto,
      values,
    };
  }
}
