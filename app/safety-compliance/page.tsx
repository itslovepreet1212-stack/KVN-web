import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { safetyTasks } from "@/content/copy";
import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

export const metadata: Metadata = {
  title: "Safety & compliance",
  description:
    "How KVN Transport Inc maintains DOT Driver Qualification files, ELD compliance, and preventative maintenance, with direct FMCSA SAFER and MOTUS verification links.",
  alternates: { canonical: "/safety-compliance" },
};

const records = [
  {
    label: "FMCSA SAFER Company Snapshot",
    detail: "Official federal record showing legal name, Lodi CA address, active authority, and MCS-150 fleet counts.",
    href: saferUrl,
  },
  {
    label: "FMCSA MOTUS Licensing & Insurance",
    detail: "Public authority history and federal BIPD/cargo insurance filings on record with DOT.",
    href: licensingInsuranceUrl,
  },
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        label="04 — Safety & Compliance"
        title="Safety and compliance records."
        lede="Review the driver, ELD, and equipment records KVN Transport Inc. maintains for freight shipments, along with direct links to public FMCSA filings."
        facts={[
          { label: "Authority", value: site.authority.status },
          { label: "USDOT", value: site.usdot },
          { label: "MC Number", value: `MC-${site.mc}` },
          { label: "MCS-150 filed", value: site.mcs150Filed },
        ]}
      />

      <section aria-labelledby="safety-work-heading" className="surface-well">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-accent-deep">Compliance Records</p>
            <h2
              id="safety-work-heading"
              className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              Areas we maintain.
            </h2>
            <p className="mt-5 text-muted">
              Driver qualification, ELD, inspection, and filing records are kept for broker
              review and linked to the public FMCSA record where available.
            </p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {safetyTasks.map((task, index) => (
              <li
                key={task.title}
                className="grid grid-cols-1 gap-3 border-b border-rule py-7 first:border-t sm:grid-cols-12"
              >
                <span className="record label pt-1 text-accent-deep sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-title font-semibold text-ink">{task.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{task.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="records-heading" className="bg-paper-2 text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-amber">Federal Verification</p>
          <h2 id="records-heading" className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink">
            Verify our public FMCSA records directly.
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {records.map((record) => (
              <li key={record.label}>
                <TiltCard3D>
                  <a
                    href={record.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex min-h-36 flex-col justify-between p-7 transition-colors duration-150 hover:border-amber/50"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="font-display text-title font-semibold text-ink">
                        {record.label}
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                    </span>
                    <span className="mt-4 text-sm leading-relaxed text-ink-2">{record.detail}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </TiltCard3D>
              </li>
            ))}
          </ul>
          <p className="record label mt-8 text-muted">
            MC-{site.mc} · USDOT {site.usdot} · MCS-150 {site.mcs150Filed}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
