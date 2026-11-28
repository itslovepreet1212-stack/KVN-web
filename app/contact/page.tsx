import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ConfirmGuard } from "@/components/shared/confirm-guard";
import { ContactForm } from "@/components/forms/contact-form";
import { buildMailto } from "@/lib/contact";
import { operations, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact KVN Transport Inc in Lodi, California — phone (209) 328-0212, email, and USDOT 3530636. For freight brokers and professional drivers.",
};

export default function ContactPage() {
  // Only the boolean is sent to the browser; provider keys stay server-side.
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
        label="08 — Contact"
        title="Reach the desk."
        lede="Call for a same-day answer on a load, or email for paperwork. Every number and address on this page comes from the company's public FMCSA record."
        facts={[
          { label: "Phone", value: site.phone.display },
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: site.mc },
        ]}
      />

      <section aria-labelledby="contact-channels-heading" className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-amber">Direct</p>
            <h2
              id="contact-channels-heading"
              className="wide mt-4 font-display text-h2 font-bold text-paper"
            >
              Three ways in.
            </h2>
          </div>

          <div className="flex flex-col gap-px border border-graphite-line bg-graphite-line lg:col-span-7 lg:col-start-6">
            <a
              href={`tel:${site.phone.href}`}
              className="flex min-h-24 items-center gap-5 bg-graphite p-7 transition-colors duration-150 hover:bg-graphite-soft"
            >
              <Phone className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span>
                <span className="label block text-steel">Call</span>
                <span className="font-mono text-lg text-paper">{site.phone.display}</span>
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-24 items-center gap-5 bg-graphite p-7 transition-colors duration-150 hover:bg-graphite-soft"
            >
              <Mail className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span className="min-w-0">
                <span className="label block text-steel">Email</span>
                <span className="block break-all font-mono text-lg text-paper">
                  {site.email}
                </span>
              </span>
            </a>
            <div className="flex min-h-24 items-center gap-5 bg-graphite p-7">
              <MapPin className="h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span>
                <span className="label block text-steel">Principal place of business</span>
                <span className="text-paper">{site.address.display}</span>
              </span>
            </div>
            <ConfirmGuard fact={operations.businessHours}>
              {(hours) => (
                <div className="flex min-h-24 items-center gap-5 bg-graphite p-7">
                  <span className="label text-steel">Hours</span>
                  <span className="text-paper">{hours}</span>
                </div>
              )}
            </ConfirmGuard>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-signal">Write to the desk</p>
            <h2
              id="contact-form-heading"
              className="wide mt-4 font-display text-h2 font-bold text-ink"
            >
              Send a note.
            </h2>
            <p className="mt-5 text-steel-ink">
              Use the form for a load, onboarding paperwork or a driving question.
              Phone is faster when a load is already moving.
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
