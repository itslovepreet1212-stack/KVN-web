import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LaneDivider } from "@/components/shared/lane-divider";
import { CtaBand } from "@/components/home/cta-band";
import { bookingSteps, loadStages } from "@/content/copy";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "From the first lane request to the signed rate confirmation and delivery updates — the booking and tracking process at KVN Transport Inc.",
};

export default function HowWeWorkPage() {
  // Only the transit-stage steps are shown here; all six live on the home page.
  const transit = loadStages.slice(2, 5);

  return (
    <>
      <PageHero
        label="02 — How we work"
        title="From lane request to delivery."
        lede="Two short lists: what happens when you book, and what happens once the truck is rolling. Both handled by the same dispatch desk."
      />

      <section aria-labelledby="booking-heading" className="bg-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2 id="booking-heading" className="wide font-display text-h2 font-bold text-paper">
            Booking
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-px border border-graphite-line bg-graphite-line sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step) => (
              <li key={step.number} className="flex flex-col bg-graphite p-7">
                <span className="label text-amber">{step.number}</span>
                <h3 className="wide mt-8 font-display text-h4 font-bold text-paper">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <LaneDivider className="mx-auto max-w-[1280px]" />
      </section>

      <section aria-labelledby="transit-heading" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-signal">While the load moves</p>
            <h2
              id="transit-heading"
              className="wide mt-4 font-display text-h2 font-bold text-ink"
            >
              Updates at the interval you agree.
            </h2>
            <p className="mt-5 text-steel-ink">
              The cadence is set at booking: a check call at pickup, location and ETA
              through transit, and an immediate call if anything changes.
            </p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {transit.map((stage) => (
              <li
                key={stage.id}
                className="grid grid-cols-1 gap-2 border-b border-paper-line py-6 first:border-t sm:grid-cols-12 sm:gap-6"
              >
                <span className="label pt-1 text-signal sm:col-span-2">{stage.number}</span>
                <h3 className="wide font-display text-h4 font-bold text-ink sm:col-span-4">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-steel-ink sm:col-span-6">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <LaneDivider className="mx-auto max-w-[1280px]" tone="light" />
      </section>

      <CtaBand />
    </>
  );
}
