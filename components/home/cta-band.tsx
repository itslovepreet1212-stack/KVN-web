import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { saferUrl } from "@/lib/fmcsa";

/**
 * Closing call-to-action band — ink with a single coral action.
 * The accent never fills a whole viewport.
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-end gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-amber">Next step</p>
          <h2
            id="cta-heading"
            className="mt-4 max-w-2xl font-display text-h2 font-semibold tracking-tight text-white"
          >
            Send us the lane.
          </h2>
          <p className="mt-4 max-w-xl text-lede text-steel">
            Pickup and delivery, dates, and the rate or rate basis. The desk confirms
            capacity and the rate by return.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
          <Link href="/broker-onboarding" className="btn btn-primary">
            Book a load
          </Link>
          <a
            href={saferUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary text-white"
          >
            Verify on FMCSA
            <ArrowUpRight className="h-4 w-4" aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={`tel:${site.phone.href}`}
            className="record inline-flex min-h-11 items-center text-sm text-steel underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-white"
          >
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
