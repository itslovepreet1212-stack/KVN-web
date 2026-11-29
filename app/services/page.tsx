import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { LaneDivider } from "@/components/shared/lane-divider";
import { CtaBand } from "@/components/home/cta-band";
import { faqs, services } from "@/content/copy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "General freight dispatch, load status updates, and safety records at KVN Transport Inc, USDOT 3530636, MC-1175265.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="01 — Freight Services"
        title="Services for brokers and shippers."
        lede="KVN Transport Inc arranges interstate general freight, shares load status updates, and provides the compliance records requested during broker setup."
        facts={[
          { label: "Authority", value: site.authority.status },
          { label: "Commodity", value: site.authority.cargo },
          { label: "USDOT", value: site.usdot },
          { label: "MC Number", value: `MC-${site.mc}` },
        ]}
      />

      <section aria-label="Service details" className="surface-well">
        <ol className="mx-auto max-w-[1280px] px-4 md:px-6">
          {services.map((service) => (
            <li
              key={service.id}
              className="grid grid-cols-1 gap-6 border-b border-rule py-12 md:grid-cols-12 md:gap-8 md:py-14"
            >
              <div className="md:col-span-2">
                <span className="record label text-accent-deep">{service.code}</span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-display text-h3 font-semibold tracking-tight text-ink">
                  {service.title}
                </h2>
                <p className="mt-3 font-medium text-ink">{service.summary}</p>
                <p className="mt-4 inline-block rounded-lg border border-well-rule bg-card px-3 py-2 text-xs text-muted">
                  Deliverable: <span className="font-medium text-ink">{service.deliverable}</span>
                </p>
              </div>
              <div className="md:col-span-6">
                <p className="leading-relaxed text-muted">{service.body}</p>
                <ul className="mt-6 space-y-3 border-t border-well-rule pt-6">
                  {service.tasks.map((task) => (
                    <li key={task} className="flex gap-3 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden />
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

      <section aria-labelledby="services-faq-heading" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-amber">Common Questions</p>
            <h2 id="services-faq-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
              What brokers ask before tendering.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.slice(0, 5).map((item) => (
              <details key={item.question} className="group border-b border-rule first:border-t">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className="label shrink-0 text-amber transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-2">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
