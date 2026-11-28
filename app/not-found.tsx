import Link from "next/link";

/** Light 404 — no dark band, one coral action. */
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col justify-center px-4 py-20 md:px-6">
      <p className="label text-signal-ink">404 — Not found</p>
      <h1 className="mt-5 max-w-3xl font-display text-h1 font-semibold tracking-tight text-ink">
        That page is not on the route.
      </h1>
      <p className="mt-5 max-w-xl text-lede text-steel-ink">
        The address may have changed. Start from the home page, or call the dispatch
        desk if you are looking for a load.
      </p>
      <Link href="/" className="btn btn-primary mt-8 w-fit">
        Back to home
      </Link>
    </section>
  );
}
