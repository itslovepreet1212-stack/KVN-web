import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Basic terms for using the KVN Transport Inc website. Draft for owner and legal review.",
  alternates: { canonical: "/terms" },
};

/** Draft — no invented contract terms, just the review notice and basics. */
export default function TermsPage() {
  return (
    <>
      <PageHero
        label="Legal — draft"
        title="Terms"
        lede="A short, honest note on what this website is and what it is not. This page needs owner and legal review before publication."
      />

      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
        <p className="border-l-2 border-signal bg-paper-2 px-6 py-5 text-sm leading-relaxed text-ink">
          Draft notice — owner and legal review needed. Do not treat this as final
          legal advice.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section aria-labelledby="terms-site">
              <h2 id="terms-site" className="font-display text-h3 font-semibold text-ink">
                This website
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                The pages here describe KVN Transport Inc and link to public FMCSA
                records. Reading them does not create a contract.
              </p>
            </section>

            <section aria-labelledby="terms-rates">
              <h2 id="terms-rates" className="font-display text-h3 font-semibold text-ink">
                Rates and capacity
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                Nothing on this site is a quote or a commitment of capacity. Rates,
                pickup windows and equipment are confirmed in writing per load.
              </p>
            </section>

            <section aria-labelledby="terms-records">
              <h2 id="terms-records" className="font-display text-h3 font-semibold text-ink">
                Public records
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                Authority and fleet figures are taken from FMCSA’s public records and
                may change. The FMCSA links on this site are the authoritative source.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="label text-signal-ink">Still to confirm</p>
            <ul className="mt-5 space-y-3 text-sm text-steel-ink">
              <li>Final governing-law clause.</li>
              <li>Any carrier contract terms the owner wants linked here.</li>
              <li>Effective date once legal review is complete.</li>
            </ul>
          </aside>
        </div>
      </div>
    </>
  );
}
