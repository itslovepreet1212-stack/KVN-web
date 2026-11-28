import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";

/**
 * Closing call-to-action band — Signal Red, used once per page.
 * White on #D7261E measures 4.8:1 (WCAG AA).
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-signal text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-end gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-white/80">Next step</p>
          <h2
            id="cta-heading"
            className="wide mt-4 font-display text-h2 font-extrabold text-white"
          >
            Send us the lane.
          </h2>
          <p className="mt-4 max-w-xl text-lede text-white/90">
            Pickup and delivery, dates, and the rate or rate basis. The desk confirms
            capacity and the rate by return.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center rounded-[2px] bg-paper px-7 text-sm font-medium text-ink transition-colors duration-150 hover:bg-white"
          >
            Work with us
          </Link>
          <a
            href={`tel:${site.phone.href}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-white/70 px-7 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span className="font-mono">{site.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
