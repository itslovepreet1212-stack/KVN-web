type PageHeroProps = {
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Short verified facts shown as a mono strip below the lede. */
  facts?: Array<{ label: string; value: React.ReactNode }>;
};

/** Shared top band for inner pages — labels and facts are always mono. */
export function PageHero({ label, title, lede, facts }: PageHeroProps) {
  return (
    <section className="border-b border-graphite-line bg-ink-deep">
      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
        <p className="label text-amber">{label}</p>
        <h1 className="wide mt-5 max-w-4xl font-display text-h1 font-extrabold text-paper">
          {title}
        </h1>
        {lede && <p className="mt-6 max-w-2xl text-lede text-steel">{lede}</p>}

        {facts && facts.length > 0 && (
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-graphite-line pt-6">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt className="label text-steel">{fact.label}</dt>
                <dd className="font-mono text-sm text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
