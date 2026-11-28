import { site, fleet, confirmed } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CountUp } from "@/components/home/count-up";

/** Formats the MCS-150 date: "2026-02-18" → "18 Feb 2026". */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[Number(m) - 1]} ${y}`;
}

/**
 * Stats — only figures confirmed in content/site.ts are rendered.
 * The count-up animation is wired in milestone (d) via [data-countup].
 */
export function StatsSection() {
  const powerUnits = confirmed(fleet.powerUnits);
  const drivers = confirmed(fleet.drivers);

  // Nothing confirmed → render nothing at all.
  if (powerUnits === null && drivers === null) return null;

  const stats = [
    powerUnits !== null && {
      value: powerUnits,
      label: "Power units",
      note: "Trucks on the road",
    },
    drivers !== null && {
      value: drivers,
      label: "Drivers",
      note: "On the roster",
    },
    {
      value: site.authority.status,
      label: "FMCSA authority",
      note: `MC-${site.mc} · for-hire · interstate`,
      isText: true,
    },
  ].filter(Boolean) as Array<{
    value: number | string;
    label: string;
    note: string;
    isText?: boolean;
  }>;

  return (
    <section aria-labelledby="stats-heading" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          id="stats-heading"
          label="02 — On the record"
          title="Numbers anyone can check."
          lede="The fleet figures below come from the MCS-150 the company filed with FMCSA — public records, not marketing."
          tone="light"
        />

        <Reveal>
          <dl className="mt-14 grid grid-cols-1 border-t border-paper-line sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-paper-line py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
            >
              {stat.isText ? (
                <dd
                  className="wide font-display font-extrabold text-ink"
                  style={{ fontSize: "var(--text-h2)" }}
                >
                  {stat.value}
                </dd>
              ) : (
                <CountUp
                  value={stat.value as number}
                  className="wide font-display font-extrabold text-ink"
                  style={{ fontSize: "var(--text-h1)" }}
                />
              )}
              <dt className="label mt-4 text-signal">{stat.label}</dt>
              <p className="mt-2 text-sm text-steel-ink">{stat.note}</p>
            </div>
          ))}
        </dl>
        </Reveal>

        <p className="label mt-8 text-steel-ink">
          MCS-150 last filed {formatDate(site.mcs150Filed)} · USDOT {site.usdot}
        </p>
      </div>
    </section>
  );
}
