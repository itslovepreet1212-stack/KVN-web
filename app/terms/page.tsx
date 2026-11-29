import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Basic terms for using the KVN Transport Inc website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Terms"
        lede="Plain-language notes on what this website provides and what it does not."
      />

      <section className="surface-well">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-9">
              <section aria-labelledby="terms-site">
                <h2 id="terms-site" className="font-display text-h3 font-semibold text-ink">
                  This website
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  The pages here describe KVN Transport Inc and link to public FMCSA records.
                  Reading them does not create a broker-carrier agreement or transport contract.
                </p>
              </section>

              <section aria-labelledby="terms-rates">
                <h2 id="terms-rates" className="font-display text-h3 font-semibold text-ink">
                  Rates and capacity
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  Nothing on this site is a binding rate quote or a commitment of capacity. Rates,
                  pickup windows, and equipment assignments are confirmed in writing per load.
                </p>
              </section>

              <section aria-labelledby="terms-records">
                <h2 id="terms-records" className="font-display text-h3 font-semibold text-ink">
                  Public records
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  Authority and fleet figures are taken from FMCSA&apos;s public records and may
                  change. The linked FMCSA systems remain the authoritative source.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
