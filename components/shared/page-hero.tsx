import { StageSky } from "@/components/shared/stage-sky";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";

type PageHeroProps = {
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Short verified facts shown in a glass record panel beside the headline. */
  facts?: Array<{ label: string; value: React.ReactNode }>;
};

/** Shared Obsidian Command stage for inner pages. */
export function PageHero({ label, title, lede, facts }: PageHeroProps) {
  const hasFacts = Boolean(facts?.length);

  return (
    <section className="stage stage--inner telemetry-grid" aria-labelledby="page-heading">
      <StageSky />
      <div className="stage__scrim" aria-hidden="true" />

      <div
        className={`mx-auto grid max-w-[1280px] stage__grid px-4 md:px-6 ${
          hasFacts ? "" : "stage__grid--solo"
        }`}
      >
        <div className="stage__text">
          <p className="label text-amber">{label}</p>
          <h1 id="page-heading" className="mt-4 font-display text-h1 font-semibold text-ink">
            {title}
          </h1>
          {lede && <p className="mt-5 max-w-xl text-lede text-ink-2">{lede}</p>}
        </div>

        {hasFacts && (
          <TiltCard3D className="w-full max-w-[560px] justify-self-end">
            <div className="run glass">
              <div className="run__head">
                <div>
                  <p className="run__title">On the Federal Record</p>
                  <p className="run__meta">FMCSA public filing · KVN TRANSPORT INC</p>
                </div>
                <span className="chip">
                  <span className="chip__dot" aria-hidden="true" />
                  Verified
                </span>
              </div>
              <dl className="space-y-0">
                {facts?.map((fact) => (
                  <div key={fact.label} className="acct">
                    <dt className="acct__name">
                      {fact.label}
                      <span className="acct__sub">Public record</span>
                    </dt>
                    <dd className="record acct__state text-amber">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </TiltCard3D>
        )}
      </div>

      <div className="stage__foot">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3.5 md:px-6">
          <span className="record text-xs text-muted">
            KVN TRANSPORT INC · LODI, CA 95242 · USDOT 3530636
          </span>
          <span aria-hidden className="label text-amber">↓</span>
        </div>
      </div>
    </section>
  );
}
