import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LaneDivider } from "@/components/shared/lane-divider";
import { CtaBand } from "@/components/home/cta-band";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { bookingSteps, communicationCadence, loadStages } from "@/content/copy";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "From rate confirmation and shipper check-in to ELD check calls and clean POD billing — the operational process at KVN Transport Inc.",
  alternates: { canonical: "/how-we-work" },
};

export default function HowWeWorkPage() {
  const transit = loadStages.slice(2, 6);

  return (
    <>
      <PageHero
        label="02 — How We Work"
        title="From tender to signed POD."
        lede="Review the booking steps, load status updates, and delivery paperwork used for interstate general freight shipments."
      />

      <section aria-labelledby="booking-heading" className="surface-well">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-accent-deep">Step-by-step</p>
          <h2 id="booking-heading" className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink">
            Booking &amp; Tender Execution
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step) => (
              <li key={step.number} className="card flex flex-col p-6">
                <span className="record label text-accent-deep">{step.number}</span>
                <h3 className="mt-8 font-display text-h3 font-semibold text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <LaneDivider className="mx-auto max-w-[1280px]" tone="light" />
      </section>

      <section aria-labelledby="cadence-heading" className="bg-paper-2 text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-amber">Broker Updates</p>
          <h2 id="cadence-heading" className="mt-3 font-display text-h2 font-semibold text-ink">
            Load Status Updates
          </h2>
          <p className="mt-4 max-w-2xl text-ink-2">
            Pickup, ETA, exception, and delivery information is shared at the interval agreed when
            the load is booked.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-5">
            {communicationCadence.map((item) => (
              <TiltCard3D key={item.stage}>
                <div className="glass flex h-full flex-col p-5">
                  <p className="record text-xs text-amber">{item.timing}</p>
                  <h3 className="mt-3 font-display text-title font-semibold text-ink">{item.stage}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.detail}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="transit-heading" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-amber">In-Transit &amp; Settlement</p>
            <h2
              id="transit-heading"
              className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              Delivery Paperwork & Settlement
            </h2>
            <p className="mt-5 text-ink-2">
              Accessorials, lumper receipts, and detention timestamps are documented at the dock
              and submitted together with the signed BOL.
            </p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {transit.map((stage) => (
              <li
                key={stage.id}
                className="grid grid-cols-1 gap-2 border-b border-rule py-6 first:border-t sm:grid-cols-12 sm:gap-6"
              >
                <span className="record label pt-1 text-amber sm:col-span-2">{stage.number}</span>
                <h3 className="font-display text-title font-semibold text-ink sm:col-span-4">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-2 sm:col-span-6">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <LaneDivider className="mx-auto max-w-[1280px]" tone="dark" />
      </section>

      <CtaBand />
    </>
  );
}
