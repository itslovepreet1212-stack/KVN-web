import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { ConfirmGuard } from "@/components/shared/confirm-guard";
import { bookingSteps, faqs, onboardingDocuments } from "@/content/copy";
import { documents, site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

export const metadata: Metadata = {
  title: "Broker onboarding",
  description:
    "What freight brokers need to verify and book KVN Transport Inc: public FMCSA records, W-9 and COI on request, and the booking sequence. USDOT 3530636, MC-1175265.",
};

/** Public-record links are always live; owner-supplied files stay hidden
 *  until their paths are confirmed in content/site.ts. */
export default function BrokerPage() {
  return (
    <>
      <PageHero
        label="05 — Broker onboarding"
        title="Verify, then book."
        lede="Start with the public FMCSA records — authority, insurance filings and fleet figures. Ask us for the W-9 and COI in the same email."
        facts={[
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: site.mc },
          { label: "Authority", value: site.authority.status },
        ]}
      />

      <section aria-labelledby="docs-heading" className="bg-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2 id="docs-heading" className="wide font-display text-h2 font-bold text-paper">
            The onboarding packet
          </h2>
          <ul className="mt-10 border-t border-graphite-line">
            {onboardingDocuments.map((doc, index) => {
              const isPublic = doc.publicRecord;
              const href = index === 0 ? saferUrl : index === 1 ? licensingInsuranceUrl : null;
              const file = index === 2 ? documents.w9 : documents.coi;

              return (
                <li
                  key={doc.label}
                  className="grid grid-cols-1 gap-3 border-b border-graphite-line py-7 md:grid-cols-12 md:gap-8"
                >
                  <span className="label pt-1 text-amber md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="wide font-display text-h4 font-bold text-paper">
                      {doc.label}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-sm leading-relaxed text-steel">{doc.detail}</p>

                    {isPublic && href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
                      >
                        Open the FMCSA record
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
                            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-paper underline decoration-signal decoration-1 underline-offset-4 hover:text-amber"
                          >
                            Download the document
                          </a>
                        )}
                      </ConfirmGuard>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-8">
            <a
              href={`mailto:${site.email}?subject=Onboarding%20packet%20request`}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Request the W-9 and COI by email
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="broker-steps-heading" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2
            id="broker-steps-heading"
            className="wide font-display text-h2 font-bold text-ink"
          >
            How a booking runs
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-px border border-paper-line bg-paper-line sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step) => (
              <li key={step.number} className="bg-paper p-7">
                <span className="label text-signal">{step.number}</span>
                <h3 className="wide mt-8 font-display text-h4 font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-ink">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-amber">Questions</p>
            <h2 id="faq-heading" className="wide mt-4 font-display text-h2 font-bold text-paper">
              Before you call
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group border-b border-graphite-line first:border-t"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-paper [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className="label shrink-0 text-amber transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-8 text-sm leading-relaxed text-steel">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
