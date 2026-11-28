import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { ConfirmGuard } from "@/components/shared/confirm-guard";
import { site, fleet, operations } from "@/content/site";

export const metadata: Metadata = {
  title: "Equipment & lanes",
  description:
    "What the public FMCSA record shows about KVN Transport Inc's fleet, and how to ask about equipment and lanes directly. USDOT 3530636.",
};

/** Sections with no confirmed owner data render nothing at all. */
export default function EquipmentPage() {
  return (
    <>
      <PageHero
        label="03 — Equipment & lanes"
        title="What the record shows."
        lede="Fleet figures come from the company's MCS-150 filing. Equipment details and lanes are only published once the owner confirms them — until then, ask us directly."
        facts={[
          { label: "Commodity", value: site.authority.cargo },
          { label: "USDOT", value: site.usdot },
        ]}
      />

      <section aria-labelledby="fleet-heading" className="bg-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2 id="fleet-heading" className="wide font-display text-h2 font-bold text-paper">
            Fleet
          </h2>

          <dl className="mt-10 grid grid-cols-1 border-t border-graphite-line sm:grid-cols-3">
            <div className="border-b border-graphite-line py-8 sm:border-b-0 sm:border-r sm:pr-8">
              <dd className="wide font-display text-h1 font-extrabold text-paper">
                {fleet.powerUnits.value}
              </dd>
              <dt className="label mt-3 text-signal">Power units</dt>
              <p className="mt-2 text-sm text-steel">FMCSA MCS-150 · filed {site.mcs150Filed}</p>
            </div>
            <div className="border-b border-graphite-line py-8 sm:border-b-0 sm:border-r sm:px-8">
              <dd className="wide font-display text-h1 font-extrabold text-paper">
                {fleet.drivers.value}
              </dd>
              <dt className="label mt-3 text-signal">Drivers</dt>
              <p className="mt-2 text-sm text-steel">FMCSA MCS-150 · filed {site.mcs150Filed}</p>
            </div>
            <ConfirmGuard fact={fleet.trailers}>
              {(count) => (
                <div className="py-8 sm:pl-8">
                  <dd className="wide font-display text-h1 font-extrabold text-paper">{count}</dd>
                  <dt className="label mt-3 text-signal">Trailers</dt>
                  <p className="mt-2 text-sm text-steel">Owner-confirmed</p>
                </div>
              )}
            </ConfirmGuard>
          </dl>

          <ConfirmGuard fact={fleet.equipment}>
            {(equipment) => (
              <p className="mt-8 text-steel">Equipment: {equipment}</p>
            )}
          </ConfirmGuard>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-steel">
            Equipment type and trailer details are published here only after the owner
            confirms them. Ask us directly and we will tell you what is available for
            your lane.
          </p>
        </div>
      </section>

      <section aria-labelledby="lanes-heading" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2 id="lanes-heading" className="wide font-display text-h2 font-bold text-ink">
            Lanes
          </h2>
          <ConfirmGuard fact={operations.lanes}>
            {(lanes) => (
              <ul className="mt-8 flex flex-wrap gap-3">
                {lanes.map((lane) => (
                  <li
                    key={lane}
                    className="border border-paper-line px-4 py-3 font-mono text-sm text-ink"
                  >
                    {lane}
                  </li>
                ))}
              </ul>
            )}
          </ConfirmGuard>
          <ConfirmGuard fact={operations.statesServed}>
            {(states) => (
              <p className="mt-6 text-steel-ink">States served: {states.join(", ")}</p>
            )}
          </ConfirmGuard>
          <p className="mt-6 max-w-2xl text-steel-ink">
            The company is authorized for interstate general freight. Specific lanes
            are confirmed per load — send us your pickup and delivery points.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
