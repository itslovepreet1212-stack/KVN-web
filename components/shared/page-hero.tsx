type PageHeroProps = {
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Short verified facts shown in a hairline strip below the lede. */
  facts?: Array<{ label: string; value: React.ReactNode }>;
};

/** Shared top band for inner pages — paper, left-aligned, record strip. */
export function PageHero({ label, title, lede, facts }: PageHeroProps) {
  return (
    <section className="border-b border-paper-line bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 md:py-16">
        <p className="label text-signal-ink">{label}</p>
        <h1 className="mt-4 max-w-4xl font-display text-h1 font-semibold tracking-tight text-ink">
          {title}
        </h1>
        {lede && <p className="mt-5 max-w-2xl text-lede text-steel-ink">{lede}</p>}

        {facts && facts.length > 0 && (
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper-line pt-6">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt className="label text-steel-ink">{fact.label}</dt>
                <dd className="text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
