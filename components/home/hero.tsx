import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { saferUrl } from "@/lib/fmcsa";
import { UsMap } from "./us-map";

/**
 * Hero — paper, left-aligned, with the record line above the headline.
 * The map is a bordered bento tile on the right; the route line is decorative.
 */
export function Hero() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 pt-12 md:px-6 md:pt-16">
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-signal-ink">
          <span className="record">USDOT {site.usdot}</span>
          <span aria-hidden className="text-paper-line">/</span>
          <span className="record">MC-{site.mc}</span>
          <span aria-hidden className="text-paper-line">/</span>
          <span>{site.address.city}, {site.address.region}</span>
        </p>

        <h1 className="mt-5 max-w-5xl font-display text-display font-semibold tracking-tight text-ink">
          General freight,
          <br />
          dispatched in-house.
        </h1>
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="max-w-xl text-lede text-steel-ink">
            {site.name} is a US for-hire motor carrier with a registered address in{" "}
            {site.address.city}, {site.address.region}. Interstate loads, with dispatch,
            track&nbsp;&amp; trace, safety and road service handled by our own team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/broker-onboarding" className="btn btn-primary">
              Book a load
            </Link>
            <a
              href={saferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-ink"
            >
              Verify on FMCSA
              <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <p className="mt-6 text-sm text-steel-ink">
            Looking to drive?{" "}
            <Link
              href="/drive-with-us"
              className="text-ink underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-signal-ink"
            >
              Drive with us
            </Link>
          </p>
        </div>

        <div className="card p-4 lg:col-span-6 lg:col-start-7 md:p-6">
          <p className="label mb-4 text-signal-ink">From Lodi, CA</p>
          <UsMap />
        </div>
      </div>

      <div className="border-t border-paper-line">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 md:px-6">
          <span className="label text-steel-ink">Public record · checked 28 Nov 2026</span>
          <span aria-hidden className="label text-signal-ink">↓</span>
        </div>
      </div>
    </section>
  );
}
