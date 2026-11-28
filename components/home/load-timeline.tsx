import { loadStages } from "@/content/copy";
import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";

/**
 * "A load, start to finish" — the signature section.
 * Plain ordered list now; milestone (d) pins it on desktop and turns the
 * steps into a scrubbed timeline (stacked list stays as the mobile form).
 */
export function LoadTimeline() {
  return (
    <section aria-labelledby="timeline-heading" className="bg-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          id="timeline-heading"
          label="03 — A load, start to finish"
          title="Six steps, one desk."
          lede="The same team books the load, confirms it, tracks it and invoices it. Here is exactly what happens."
        />

        <ol className="mt-14 border-t border-graphite-line">
          {loadStages.map((stage) => (
            <li
              key={stage.id}
              data-step={stage.id}
              className="grid grid-cols-1 gap-3 border-b border-graphite-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <div className="md:col-span-2">
                <span className="label text-amber">{stage.number}</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="wide font-display text-h4 font-bold text-paper">
                  {stage.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-steel">{stage.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <LaneDivider className="mt-20" />
      </div>
    </section>
  );
}
