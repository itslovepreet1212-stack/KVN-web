import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col justify-center px-4 py-20 md:px-6">
      <p className="label text-amber">404 — Not found</p>
      <h1 className="wide mt-5 font-display text-h1 font-extrabold text-paper">
        That page is not on the route.
      </h1>
      <p className="mt-5 max-w-xl text-lede text-steel">
        The address may have changed. Start from the home page, or call the dispatch
        desk if you are looking for a load.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 w-fit items-center rounded-[2px] bg-signal px-7 text-sm font-medium text-white transition-colors duration-150 hover:bg-signal-deep"
      >
        Back to home
      </Link>
    </section>
  );
}
