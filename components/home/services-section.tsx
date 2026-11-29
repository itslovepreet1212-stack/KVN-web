"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Layers } from "lucide-react";
import { services } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { cn } from "@/lib/utils";

/**
 * Core freight services — interactive selector beside a 3D-tilted panel.
 */
export function ServicesSection() {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <section aria-labelledby="services-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="services-heading"
              label="01 — Freight Services"
              title="What we handle."
              lede="General freight dispatch, load status updates, and the compliance records brokers and shippers ask for before a load is tendered."
            />

            <div className="tour-list mt-10" role="tablist" aria-label="Freight services">
              {services.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  id={`service-tab-${item.id}`}
                  role="tab"
                  aria-selected={active === index}
                  aria-controls="service-panel"
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                    event.preventDefault();
                    const next = event.key === "ArrowDown"
                      ? (index + 1) % services.length
                      : (index - 1 + services.length) % services.length;
                    setActive(next);
                    document.getElementById(`service-tab-${services[next].id}`)?.focus();
                  }}
                  className="tour-summary grid w-full grid-cols-[2.5rem_minmax(0,1fr)_1rem] border-b border-rule text-left"
                >
                  <span className="record text-sm text-amber">{item.number}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-title font-semibold text-ink">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs text-muted">{item.summary}</span>
                  </span>
                  <span aria-hidden className="tour-dot" />
                </button>
              ))}
            </div>

            <p className="mt-8">
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-accent-hi decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
              >
                View service details
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex items-center">
            <TiltCard3D className="w-full">
              <div
                id="service-panel"
                role="tabpanel"
                aria-labelledby={`service-tab-${service.id}`}
                className="glass tour-pane w-full"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <p className="record text-xs text-amber">{service.code} · FREIGHT SERVICE</p>
                  <span className="chip">
                    <Layers className="h-3.5 w-3.5 text-accent-hi" aria-hidden />
                    Service {service.number} / 0{services.length}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-h2 font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-4 text-lede text-ink-2">{service.body}</p>

                <ul className="mt-8 space-y-0 border-t border-white/10">
                  {service.tasks.map((task, index) => (
                    <li
                      key={task}
                      className={cn(
                        "flex gap-3 border-b border-white/10 py-4 text-sm text-ink-2",
                        index === 0 && "pt-4",
                      )}
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-hi" aria-hidden />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-white/10 bg-paper/70 px-4 py-3.5">
                  <p className="label text-muted">Broker &amp; Shipper Deliverable</p>
                  <p className="mt-1 text-sm font-medium text-ink">{service.deliverable}</p>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>

        <LaneDivider className="mt-16" tone="dark" />
      </div>
    </section>
  );
}
