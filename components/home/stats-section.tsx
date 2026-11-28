import { site, fleet, confirmed } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { CountUp } from "@/components/home/count-up";

/** Formats the MCS-150 date: "2026-02-18" → "18 Feb 2026". */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[Number(m) - 1]} ${y}`;
}

/** Stats — only figures confirmed in content/site.ts are rendered. */
export function StatsSection() {
  const powerUnits = confirmed(fleet.powerUnits);
  const drivers = confirmed(fleet.drivers);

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
    <section aria-labelledby="stats-heading" className="bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          id="stats-heading"
          label="02 — On the record"
          title="Numbers anyone can check."
          lede="The fleet figures below come from the MCS-150 the company filed with FMCSA — public records, not marketing."
        />

        <dl className="mt-12 grid grid-cols-1 border-t border-white/15 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-white/15 py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt className="label text-amber">{stat.label}</dt>
              <dd className="mt-3">
                {stat.isText ? (
                  <span
                    className="block font-display text-h2 font-semibold tracking-tight text-white"
                    style={{ fontSize: "var(--text-h2)" }}
                  >
                    {stat.value}
                  </span>
                ) : (
                  <CountUp
                    value={stat.value as number}
                    className="record block text-h1 font-medium text-white"
                    style={{ fontSize: "var(--text-h1)" }}
                  />
                )}
                <span className="mt-2 block text-sm text-steel">{stat.note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="record label mt-8 text-steel">
          MCS-150 last filed {formatDate(site.mcs150Filed)} · USDOT {site.usdot}
        </p>
      </div>
    </section>
  );
}
