/** Shared, serializable types for the contact form. No secrets here. */

export type ContactField = "name" | "email" | "phone" | "topic" | "message" | "form";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "error" | "sent" | "unconfigured";
  message: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: ContactValues;
  mailto?: string;
};

export const initialContactState: ContactState = {
  status: "idle",
  message: "",
};

export const contactTopics = [
  { value: "freight", label: "A load or lane" },
  { value: "broker", label: "Broker onboarding" },
  { value: "driving", label: "Driving with KVN" },
  { value: "other", label: "Something else" },
] as const;

/** Builds a prefilled email link for the no-Resend fallback. */
export function buildMailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
