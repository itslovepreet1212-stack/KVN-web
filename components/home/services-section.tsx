import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { Reveal } from "@/components/shared/reveal";

/** The four in-house teams, as numbered cards. */
export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          id="services-heading"
          label="01 — What we do"
          title="Four desks, one load."
          lede="Dispatch, tracking, safety and breakdowns are handled by the same team, so nothing is handed off and forgotten."
        />

        <Reveal>
          <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-graphite-line bg-graphite-line md:grid-cols-2">
          {services.map((service) => (
            <li key={service.id} className="bg-graphite">
              <article className="flex h-full flex-col p-7 md:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="label text-amber">{service.number}</span>
                  <span aria-hidden className="lane-divider w-16 text-graphite-line" />
                </div>

                <h3 className="wide mt-5 font-display text-h3 font-bold text-paper">
                  {service.title}
                </h3>
                <p className="mt-3 text-paper">{service.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-steel">{service.body}</p>

                <ul className="mt-6 space-y-2.5">
                  {service.tasks.map((task) => (
                    <li key={task} className="flex gap-3 text-sm text-steel">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
          </ul>
        </Reveal>

        <p className="mt-10">
          <Link
            href="/services"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
          >
            How each desk works
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </Link>
        </p>

        <LaneDivider className="mt-20" />
      </div>
    </section>
  );
}
