import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { cn } from "@/lib/utils";

/** The four in-house desks, as asymmetric bento tiles. */
export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          id="services-heading"
          label="01 — What we do"
          title="Four desks, one load."
          lede="Dispatch, tracking, safety and breakdowns are handled by the same team, so nothing is handed off and forgotten."
          tone="light"
        />

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {services.map((service, index) => (
            <li
              key={service.id}
              className={cn(
                "card flex flex-col p-7 md:p-9",
                index === 0 || index === 3 ? "md:col-span-4" : "md:col-span-2",
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="record label text-signal-ink">{service.number}</span>
                <span aria-hidden className="lane-divider w-12 text-paper-line" />
              </div>

              <h3 className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-ink">{service.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-steel-ink">{service.body}</p>

              <ul className="mt-6 space-y-2.5">
                {service.tasks.map((task) => (
                  <li key={task} className="flex gap-3 text-sm text-steel-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className="mt-8">
          <Link
            href="/services"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-signal-ink"
          >
            How each desk works
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </Link>
        </p>

        <LaneDivider className="mt-16" tone="light" />
      </div>
    </section>
  );
}
