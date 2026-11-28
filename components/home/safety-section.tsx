import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { safetyTasks } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { Reveal } from "@/components/shared/reveal";

/** Safety & compliance — the paperwork promise, on a light section. */
export function SafetySection() {
  return (
    <section aria-labelledby="safety-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="safety-heading"
              label="04 — Safety & compliance"
              title="Files ready before anyone asks."
              lede="Brokers, auditors and inspectors all ask for the same documents. We keep them current so the answer is a link, not a delay."
              tone="light"
            />

            <p className="mt-8">
              <Link
                href="/safety-compliance"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-signal"
              >
                How we stay current
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </p>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <ol>
            {safetyTasks.map((task, index) => (
              <li
                key={task}
                className="flex gap-6 border-b border-paper-line py-6 first:border-t first:border-paper-line"
              >
                <span className="label shrink-0 pt-1 text-signal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-relaxed text-steel-ink">{task}</p>
              </li>
            ))}
            </ol>
          </Reveal>
        </div>

        <LaneDivider className="mt-20" tone="light" />
      </div>
    </section>
  );
}
