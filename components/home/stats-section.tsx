import { site, fleet, confirmed } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { CountUp } from "@/components/home/count-up";

/** Formats the MCS-150 date: "2026-02-18" → "18 Feb 2026". */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[Number(m) - 1]} ${y}`;
}

/** Verified Public Filing Ledger — only confirmed FMCSA figures render. */
export function StatsSection() {
  const powerUnits = confirmed(fleet.powerUnits);
  const drivers = confirmed(fleet.drivers);

  if (powerUnits === null && drivers === null) return null;

  const stats = [
    powerUnits !== null && {
      value: powerUnits,
      label: "Power units",
      note: "Power units · MCS-150",
    },
    drivers !== null && {
      value: drivers,
      label: "CDL drivers",
      note: "Registered roster · MCS-150",
    },
    {
      value: site.authority.status,
      label: "Operating status",
      note: `MC-${site.mc} · Interstate`,
      isText: true,
    },
    {
      value: "Property",
      label: "Cargo class",
      note: "General freight · For-hire",
      isText: true,
    },
  ].filter(Boolean) as Array<{
    value: number | string;
    label: string;
    note: string;
    isText?: boolean;
  }>;

  return (
    <section aria-labelledby="stats-heading" className="bg-paper-2 text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          id="stats-heading"
          label="02 — Fleet & Authority"
          title="Fleet counts from the public record."
          lede="The figures below are taken from KVN Transport Inc.'s FMCSA MCS-150 filing and operating authority record."
        />

        <dl className="tally mt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dt>{stat.label}</dt>
              <dd>
                {stat.isText ? (
                  <span className="block">{stat.value}</span>
                ) : (
                  <CountUp value={stat.value as number} className="record block text-amber" />
                )}
                <span className="mt-2 block font-sans text-xs font-normal tracking-normal text-muted">
                  {stat.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="record label mt-8 text-muted">
          MCS-150 last filed {formatDate(site.mcs150Filed)} · USDOT {site.usdot} · MC-{site.mc}
        </p>
      </div>
    </section>
  );
}
