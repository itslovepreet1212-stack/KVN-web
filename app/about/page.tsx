import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { principles } from "@/content/copy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "KVN Transport Inc is a US for-hire motor carrier with a registered address in Lodi, California. Verified FMCSA facts and the three principles behind the company name. USDOT 3530636.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="07 — About"
        title="A carrier you can look up."
        lede={`${site.name} is a US motor carrier with a registered address in ${site.address.city}, ${site.address.region}. The company runs its own fleet with in-house dispatch, track & trace, safety and road service.`}
        facts={[
          { label: "Legal name", value: site.legalName },
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: site.mc },
        ]}
      />

      <section aria-labelledby="principles-heading" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-signal-ink">The name</p>
          <h2
            id="principles-heading"
            className="mt-4 max-w-3xl font-display text-h2 font-semibold tracking-tight text-ink"
          >
            {site.tagline}
          </h2>
          <p className="mt-5 max-w-2xl text-steel-ink">
            Three principles behind the initials. One sentence each — no story we
            cannot verify.
          </p>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
            {principles.map((principle, index) => (
              <li
                key={principle.term}
                className={`card flex flex-col p-7 md:p-9 ${
                  index === 0 ? "md:col-span-6" : "md:col-span-3"
                }`}
              >
                <span className="record label text-signal-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-10 font-display text-h3 font-semibold tracking-tight text-ink">
                  {principle.term}
                </h3>
                <p className="mt-4 text-steel-ink">{principle.meaning}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-amber">On the record</p>
            <h2 id="facts-heading" className="mt-4 font-display text-h2 font-semibold tracking-tight text-white">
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
                className="grid grid-cols-1 gap-2 border-b border-white/15 py-5 first:border-t sm:grid-cols-12 sm:gap-6"
              >
                <dt className="label pt-1 text-steel sm:col-span-5">{row.label}</dt>
                <dd className="text-white sm:col-span-7">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
