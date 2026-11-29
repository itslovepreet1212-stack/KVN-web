import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { saferUrl } from "@/lib/fmcsa";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";

/**
 * Closing contact band — onboarding for brokers and shippers alongside direct
 * contact for Class A CDL drivers.
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="close-band bg-paper text-ink telemetry-grid">
      <div className="close-band__ground close-band__ground--estuary" aria-hidden="true" />
      <div className="close-band__scrim" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label text-amber">Freight &amp; Carrier Setup</p>
          <h2
            id="cta-heading"
            className="mt-4 max-w-2xl font-display text-section font-semibold text-ink"
          >
            Need a rate or carrier packet?
          </h2>
          <p className="mt-4 max-w-xl text-lede text-ink-2">
            Send your origin, destination, pickup date, commodity, and rate. Broker setup
            documents are requested through the carrier packet page.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-secondary">
              Send a message
            </Link>
            <Link href="/drive-with-us" className="btn btn-secondary">
              CDL drivers: contact us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <TiltCard3D>
            <div className="glass book w-full">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label text-amber">Broker &amp; Shipper Contact</p>
                  <p className="mt-2 font-display text-xl font-semibold text-ink">
                    {site.legalName}
                  </p>
                  <p className="record mt-1 text-xs text-muted">
                    USDOT {site.usdot} · MC-{site.mc}
                  </p>
                </div>
                <span className="chip">
                  <span className="chip__dot" aria-hidden="true" />
                  Authorized
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-2">
                Verify operating authority and insurance filings on FMCSA, then request the W-9 and
                Certificate of Insurance through the broker setup page.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/broker-onboarding" className="btn btn-primary">
                  Open broker packet
                </Link>
                <a
                  href={saferUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  FMCSA SAFER
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5">
                <a
                  href={`tel:${site.phone.href}`}
                  className="record inline-flex min-h-11 items-center gap-2 text-sm text-ink underline decoration-accent-hi decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
                >
                  <Phone className="h-3.5 w-3.5 text-amber" aria-hidden />
                  {site.phone.display}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="record inline-flex min-h-11 items-center gap-2 text-sm text-ink underline decoration-white/30 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
                >
                  <Mail className="h-3.5 w-3.5 text-amber" aria-hidden />
                  {site.email}
                </a>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
