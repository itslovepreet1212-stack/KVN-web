import Link from "next/link";

/** Clean high-contrast 404 on concrete bone well. */
export default function NotFound() {
  return (
    <section className="surface-well">
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col justify-center px-4 py-20 md:px-6">
        <p className="label text-accent-deep">404 — Route Not Found</p>
        <h1 className="mt-5 max-w-3xl font-display text-h1 font-semibold tracking-tight text-ink">
          That page is not on this route.
        </h1>
        <p className="mt-5 max-w-xl text-lede text-muted">
          The address may have changed. Return to the home page, or reach dispatch directly if you
          are verifying a load.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact dispatch
          </Link>
        </div>
      </div>
    </section>
  );
}
