import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LaneDivider } from "@/components/shared/lane-divider";
import { CtaBand } from "@/components/home/cta-band";
import { services } from "@/content/copy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Dispatch, track & trace, safety & compliance and road service — the four in-house desks at KVN Transport Inc, USDOT 3530636.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="01 — Services"
        title="What each desk does."
        lede="KVN Transport Inc runs its own fleet with in-house dispatch, tracking, safety and road service. Four desks, one load, no handoffs to a third party."
        facts={[
          { label: "Authority", value: site.authority.status },
          { label: "Commodity", value: site.authority.cargo },
          { label: "USDOT", value: site.usdot },
        ]}
      />

      <section aria-label="Service details" className="bg-graphite text-ink">
        <ol className="mx-auto max-w-[1280px] px-4 md:px-6">
          {services.map((service) => (
            <li
              key={service.id}
              className="grid grid-cols-1 gap-4 border-b border-paper-line py-10 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <div className="md:col-span-2">
                <span className="record label text-signal-ink">{service.number}</span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-display text-h3 font-semibold tracking-tight text-ink">
                  {service.title}
                </h2>
                <p className="mt-3 text-ink">{service.summary}</p>
              </div>
              <div className="md:col-span-6">
                <p className="text-steel-ink">{service.body}</p>
                <ul className="mt-6 space-y-3 border-t border-paper-line pt-6">
                  {service.tasks.map((task) => (
                    <li key={task} className="flex gap-3 text-sm text-steel-ink">
                      <span aria-hidden className="label shrink-0 text-signal-ink">→</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <LaneDivider className="mx-auto max-w-[1280px]" tone="light" />
      </section>

      <CtaBand />
    </>
  );
}
