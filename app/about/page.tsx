import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { site, fleet, confirmed } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "KVN Transport Inc is a US for-hire motor carrier registered in Lodi, California. Review the public FMCSA facts for USDOT 3530636 and MC-1175265.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const powerUnits = confirmed(fleet.powerUnits);
  const drivers = confirmed(fleet.drivers);

  return (
    <>
      <PageHero
        label="07 — About KVN Transport Inc."
        title="A US for-hire carrier based in Lodi."
        lede={`${site.name} is an authorized interstate property carrier based in ${site.address.city}, ${site.address.region}. Authority, fleet counts, and insurance filings are available through public FMCSA records.`}
        facts={[
          { label: "Legal name", value: site.legalName },
          { label: "USDOT", value: site.usdot },
          { label: "MC", value: `MC-${site.mc}` },
        ]}
      />

      <section aria-labelledby="facts-heading" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-amber">Federal Filing</p>
            <h2 id="facts-heading" className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink">
              Public Record Details
            </h2>
            <p className="mt-5 text-ink-2">
              The details below are taken from FMCSA public registry data. Direct SAFER and MOTUS
              verification links are available in the footer.
            </p>
          </div>
          <dl className="lg:col-span-7 lg:col-start-6">
            {[
              { label: "Legal name", value: site.legalName },
              { label: "Principal place of business", value: site.address.display },
              { label: "Operating authority", value: site.authority.description },
              { label: "Commodity classification", value: site.authority.cargo },
              {
                label: "MCS-150 fleet counts",
                value:
                  powerUnits !== null && drivers !== null
                    ? `${powerUnits} power units · ${drivers} drivers (filed ${site.mcs150Filed})`
                    : `Filed ${site.mcs150Filed}`,
              },
              { label: "Dispatch phone", value: site.phone.display },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 border-b border-white/15 py-5 first:border-t sm:grid-cols-12 sm:gap-6"
              >
                <dt className="label pt-1 text-muted sm:col-span-5">{row.label}</dt>
                <dd className="text-ink sm:col-span-7">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
