import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { principles } from "@/content/copy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "KVN Transport Inc is a US for-hire motor carrier headquartered in Lodi, California. Verified FMCSA facts and the three principles behind the company name. USDOT 3530636.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="07 — About"
        title="A carrier you can look up."
        lede={`${site.name} is a US motor carrier headquartered in ${site.address.city}, ${site.address.region}. The company runs its own fleet with in-house dispatch, track & trace, safety and road service.`}
        facts={[
          { label: "Legal name", value: site.legalName },
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: site.mc },
        ]}
      />

      {/* Editorial split: the name's three principles, one per column. */}
      <section aria-labelledby="principles-heading" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <p className="label text-signal">The name</p>
          <h2
            id="principles-heading"
            className="wide mt-4 max-w-3xl font-display text-h2 font-bold text-ink"
          >
            {site.tagline}
          </h2>
          <p className="mt-5 max-w-2xl text-steel-ink">
            Three principles behind the initials. One sentence each — no story we
            cannot verify.
          </p>

          <ol className="mt-12 grid grid-cols-1 gap-px border border-paper-line bg-paper-line md:grid-cols-3">
            {principles.map((principle, index) => (
              <li key={principle.term} className="flex flex-col bg-paper p-8">
                <span className="label text-signal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="wide mt-12 font-display text-h3 font-bold text-ink">
                  {principle.term}
                </h3>
                <p className="mt-4 text-steel-ink">{principle.meaning}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-amber">On the record</p>
            <h2 id="facts-heading" className="wide mt-4 font-display text-h2 font-bold text-paper">
              Public facts
            </h2>
            <p className="mt-5 text-steel">
              These details come from FMCSA’s public record, checked on 28 November
              2026. Look them up yourself — links are in the footer.
            </p>
          </div>
          <dl className="lg:col-span-7 lg:col-start-6">
            {[
              { label: "Legal name", value: site.legalName },
              { label: "Principal place of business", value: site.address.display },
              { label: "Operating authority", value: site.authority.description },
              { label: "Commodity", value: site.authority.cargo },
              { label: "MCS-150 last filed", value: site.mcs150Filed },
              { label: "Phone", value: site.phone.display },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 border-b border-graphite-line py-5 first:border-t sm:grid-cols-12 sm:gap-6"
              >
                <dt className="label pt-1 text-steel sm:col-span-5">{row.label}</dt>
                <dd className="text-paper sm:col-span-7">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
