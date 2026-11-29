import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { ConfirmGuard } from "@/components/shared/confirm-guard";
import { CopyCredential } from "@/components/shared/copy-credential";
import { bookingSteps, faqs, onboardingDocuments } from "@/content/copy";
import { documents, site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

export const metadata: Metadata = {
  title: "Broker onboarding",
  description:
    "Verify USDOT 3530636 and MC-1175265, request KVN Transport Inc.'s W-9 and Certificate of Insurance, and book interstate general freight.",
  alternates: { canonical: "/broker-onboarding" },
};

export default function BrokerPage() {
  return (
    <>
      <PageHero
        label="05 — Broker Setup & Carrier Packet"
        title="Verify credentials, get our packet, book the load."
        lede="For brokers and shippers setting up a carrier. Confirm authority and federal insurance filings on FMCSA, copy our numbers, or request the W-9 and COI by email or phone."
        facts={[
          { label: "Legal Name", value: site.legalName },
          { label: "USDOT", value: site.usdot },
          { label: "MC Number", value: `MC-${site.mc}` },
          { label: "Authority", value: site.authority.status },
        ]}
      />

      <section aria-label="Quick copy carrier credentials" className="border-b border-white/10 bg-paper-2 text-ink">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-6 md:px-6">
          <p className="label text-amber">Carrier Details</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <CopyCredential value={site.usdot} label="USDOT" />
            <CopyCredential value={`MC-${site.mc}`} label="MC" />
            <CopyCredential value={site.email} label="Dispatch email" />
            <CopyCredential value={site.phone.display} label="Dispatch phone" />
          </div>
        </div>
      </section>

      <section aria-labelledby="docs-heading" className="surface-well">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-accent-deep">Setup Checklist</p>
          <h2 id="docs-heading" className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink">
            Broker Onboarding Packet
          </h2>
          <ul className="mt-8 border-t border-rule">
            {onboardingDocuments.map((doc, index) => {
              const isPublic = doc.publicRecord;
              const href = index === 0 ? saferUrl : index === 1 ? licensingInsuranceUrl : null;
              const file = index === 2 ? documents.w9 : documents.coi;

              return (
                <li
                  key={doc.label}
                  className="grid grid-cols-1 gap-3 border-b border-rule py-7 md:grid-cols-12 md:gap-8"
                >
                  <span className="record label pt-1 text-accent-deep md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-title font-semibold text-ink">{doc.label}</h3>
                    <p className="record mt-1 text-xs text-muted">{doc.status}</p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-sm leading-relaxed text-muted">{doc.detail}</p>

                    {isPublic && href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-accent-deep decoration-1 underline-offset-4 transition-colors duration-150 hover:text-accent-deep"
                      >
                        Open FMCSA record
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}

                    {!isPublic && (
                      <ConfirmGuard fact={file}>
                        {(path) => (
                          <a
                            href={path}
                            download
                            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-accent-deep decoration-1 underline-offset-4 hover:text-accent-deep"
                          >
                            Download document
                          </a>
                        )}
                      </ConfirmGuard>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}?subject=Onboarding%20packet%20request%20-%20USDOT%203530636`}
              className="btn btn-primary"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Request W-9 &amp; COI packet
            </a>
            <a href={`tel:${site.phone.href}`} className="btn btn-secondary">
              <Phone className="h-4 w-4" aria-hidden />
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="broker-steps-heading" className="bg-paper-2 text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-amber">Booking Steps</p>
          <h2
            id="broker-steps-heading"
            className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink"
          >
            How a booking runs
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step) => (
              <li key={step.number} className="card p-6">
                <span className="record label text-amber">{step.number}</span>
                <h3 className="mt-8 font-display text-title font-semibold text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="surface-well">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-accent-deep">Broker FAQ</p>
            <h2 id="faq-heading" className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink">
              Before you tender.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((item) => (
              <details key={item.question} className="group border-b border-rule first:border-t">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className="label shrink-0 text-accent-deep transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
