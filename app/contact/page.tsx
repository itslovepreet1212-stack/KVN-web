import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ConfirmGuard } from "@/components/shared/confirm-guard";
import { ContactForm } from "@/components/forms/contact-form";
import { CopyCredential } from "@/components/shared/copy-credential";
import { buildMailto } from "@/lib/contact";
import { operations, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact KVN Transport Inc in Lodi, California — phone (209) 328-0212, email, and USDOT 3530636. For freight brokers, shippers, and professional drivers.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL,
  );
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const mailtoFallback = buildMailto(
    site.email,
    "Website enquiry",
    "Please describe your load or question here.",
  );

  return (
    <>
      <PageHero
        label="08 — Contact Dispatch & Compliance"
        title="Reach the desk directly."
        lede="Call with load questions or send lane details and carrier onboarding requests by email."
        facts={[
          { label: "Phone", value: site.phone.display },
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: `MC-${site.mc}` },
        ]}
      />

      <section aria-labelledby="contact-channels-heading" className="bg-paper-2 text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-amber">Direct Channels</p>
            <h2
              id="contact-channels-heading"
              className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              Phone, email &amp; Lodi address.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-2">
              Copy verified numbers or reach the desk directly below.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <CopyCredential value={`USDOT ${site.usdot}`} label="USDOT" />
              <CopyCredential value={`MC-${site.mc}`} label="MC" />
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
            <a
              href={`tel:${site.phone.href}`}
              className="card flex min-h-24 items-center gap-5 p-7 transition-colors duration-150 hover:border-amber/50"
            >
              <Phone className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span>
                <span className="label block text-muted">Call Dispatch</span>
                <span className="record text-lg text-ink">{site.phone.display}</span>
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="card flex min-h-24 items-center gap-5 p-7 transition-colors duration-150 hover:border-amber/50"
            >
              <Mail className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span className="min-w-0">
                <span className="label block text-muted">Email</span>
                <span className="record block break-all text-lg text-ink">{site.email}</span>
              </span>
            </a>
            <div className="card flex min-h-24 items-center gap-5 p-7">
              <MapPin className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span>
                <span className="label block text-muted">Principal place of business</span>
                <span className="text-ink">{site.address.display}</span>
              </span>
            </div>
            <ConfirmGuard fact={operations.businessHours}>
              {(hours) => (
                <div className="card flex min-h-24 items-center gap-5 p-7">
                  <span className="label text-muted">Hours</span>
                  <span className="text-ink">{hours}</span>
                </div>
              )}
            </ConfirmGuard>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="surface-well">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-accent-deep">Write to the desk</p>
            <h2
              id="contact-form-heading"
              className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              Send a load or setup inquiry.
            </h2>
            <p className="mt-5 text-muted">
              Include origin, destination, dates, and commodity for freight quotes, or send
              broker onboarding questions. Call directly if a truck is already in transit.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm
              emailConfigured={emailConfigured}
              turnstileSiteKey={turnstileSiteKey}
              mailtoFallback={mailtoFallback}
            />
          </div>
        </div>
      </section>
    </>
  );
}
