import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { saferUrl } from "@/lib/fmcsa";
import { UsMap } from "./us-map";

/**
 * Hero — the first screen.
 * Top: mono record line + the full-width display headline (editorial style).
 * Below: who the company is + the two actions a visitor needs
 * (book / verify) on the left, the US map with the route line on the right.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-deep">
      <div className="mx-auto max-w-[1280px] px-4 pt-14 md:px-6 md:pt-20">
        {/* Record line */}
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-amber">
          <span>USDOT {site.usdot}</span>
          <span aria-hidden className="text-steel">/</span>
          <span>MC-{site.mc}</span>
          <span aria-hidden className="text-steel">/</span>
          <span className="text-steel">
            {site.address.city}, {site.address.region}
          </span>
        </p>

        {/* Full-width display headline */}
        <h1 className="wide mt-6 font-display text-display font-extrabold text-paper">
          General freight,
          <br />
          dispatched in-house.
        </h1>
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 pb-14 pt-10 md:px-6 md:pb-20 md:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* Copy + actions */}
        <div className="lg:col-span-5">
          <p className="max-w-xl text-lede text-steel">
            {site.name} is a US for-hire motor carrier headquartered in {site.address.city},{" "}
            {site.address.region}. Interstate loads, with dispatch, track&nbsp;&amp; trace,
            safety and road service handled by our own team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/broker-onboarding"
              className="inline-flex min-h-12 items-center rounded-[2px] bg-signal px-7 text-sm font-medium text-white transition-colors duration-150 hover:bg-signal-deep"
            >
              Book a load
            </Link>
            <a
              href={saferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-graphite-line px-7 text-sm font-medium text-paper transition-colors duration-150 hover:border-amber hover:text-amber"
            >
              Verify us on FMCSA
              <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <p className="mt-6 text-sm text-steel">
            Looking to drive?{" "}
            <Link
              href="/drive-with-us"
              className="text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
            >
              Drive with us
            </Link>
          </p>
        </div>

        {/* Map */}
        <div className="lg:col-span-6 lg:col-start-7">
          <UsMap />
        </div>
      </div>

      {/* Bottom hairline with the scroll cue */}
      <div className="border-t border-graphite-line">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 md:px-6">
          <span className="label text-steel">Scroll</span>
          <span aria-hidden className="label text-amber">↓</span>
        </div>
      </div>
    </section>
  );
}
