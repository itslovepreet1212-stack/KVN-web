import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { safetyTasks } from "@/content/copy";
import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

export const metadata: Metadata = {
  title: "Safety & compliance",
  description:
    "How KVN Transport Inc keeps driver and vehicle records current, plus direct links to the FMCSA SAFER and Licensing & Insurance public records. USDOT 3530636.",
};

const records = [
  { label: "Company snapshot", detail: "SAFER — name, address, authority, fleet figures", href: saferUrl },
  { label: "Authority & insurance", detail: "MOTUS — licensing and insurance filings", href: licensingInsuranceUrl },
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        label="04 — Safety & compliance"
        title="Records kept current."
        lede="Compliance here means the driver files, expiries and filing dates are in order before a broker, auditor or inspector asks for them."
        facts={[
          { label: "Authority", value: site.authority.status },
          { label: "USDOT", value: site.usdot },
          { label: "MCS-150 filed", value: site.mcs150Filed },
        ]}
      />

      <section aria-labelledby="safety-work-heading" className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-amber">The work</p>
            <h2
              id="safety-work-heading"
              className="wide mt-4 font-display text-h2 font-bold text-paper"
            >
              Four recurring jobs.
            </h2>
            <p className="mt-5 text-steel">
              No ratings or scores are claimed here. Everything on this page is either
              a process we run or a public FMCSA record.
            </p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {safetyTasks.map((task, index) => (
              <li
                key={task}
                className="grid grid-cols-1 gap-3 border-b border-graphite-line py-7 first:border-t sm:grid-cols-12"
              >
                <span className="label pt-1 text-amber sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-paper sm:col-span-10">{task}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="records-heading" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
          <h2 id="records-heading" className="wide font-display text-h2 font-bold text-ink">
            Check the public record yourself.
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-px border border-paper-line bg-paper-line sm:grid-cols-2">
            {records.map((record) => (
              <li key={record.label} className="bg-paper">
                <a
                  href={record.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-32 flex-col justify-between p-7 transition-colors duration-150 hover:bg-paper-bright"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="wide font-display text-h4 font-bold text-ink">
                      {record.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-signal" aria-hidden />
                  </span>
                  <span className="mt-5 text-sm text-steel-ink">{record.detail}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-8 text-steel-ink">
            MC-{site.mc} · USDOT {site.usdot}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
