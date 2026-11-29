import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { safetyTasks } from "@/content/copy";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";

/** Safety & compliance — concrete bone "day well" and public record facts. */
export function SafetySection() {
  return (
    <section aria-labelledby="safety-heading" className="surface-well">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="safety-heading"
              label="04 — Safety & Compliance"
              title="Compliance records brokers can check."
              lede="Brokers and shippers can verify authority and insurance filings through FMCSA and request driver, ELD, and equipment records before tendering a load."
              tone="light"
            />

            <div className="mt-8 rounded-2xl border border-well-rule bg-card p-6">
              <div className="flex items-center gap-2 text-accent-deep">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                <p className="label text-accent-deep">Public Records</p>
              </div>
              <p className="mt-2 font-display text-lg font-semibold text-ink">
                {site.authority.description}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-well-rule pt-4 text-xs">
                <div>
                  <dt className="label text-muted">USDOT</dt>
                  <dd className="record mt-1 text-ink">{site.usdot}</dd>
                </div>
                <div>
                  <dt className="label text-muted">MC</dt>
                  <dd className="record mt-1 text-ink">{site.mc}</dd>
                </div>
              </dl>
            </div>

            <p className="mt-8">
              <Link
                href="/safety-compliance"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-accent-deep decoration-1 underline-offset-4 transition-colors duration-150 hover:text-accent-deep"
              >
                View safety &amp; compliance
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>

          <ol className="tour-list lg:col-span-6 lg:col-start-7">
            {safetyTasks.map((task, index) => (
              <li key={task.title} className="flex gap-5 border-b border-rule py-6">
                <span className="record label shrink-0 pt-1 text-accent-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-title font-semibold text-ink">{task.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{task.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <LaneDivider className="mt-16" tone="light" />
      </div>
    </section>
  );
}
