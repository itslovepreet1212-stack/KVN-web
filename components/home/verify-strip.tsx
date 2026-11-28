import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

type RecordLinkProps = { href: string; children: React.ReactNode };

function RecordLink({ href, children }: RecordLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Verify strip — the public FMCSA records, directly under the hero so a
 * broker can confirm the carrier without scrolling further.
 */
export function VerifyStrip() {
  return (
    <section aria-label="Verify us" className="border-b border-graphite-line bg-graphite">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 py-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-6">
        <p className="label shrink-0 text-amber">Verify us</p>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm">
          <li className="flex items-center gap-2">
            <span className="text-steel">USDOT</span>
            <RecordLink href={saferUrl}>{site.usdot}</RecordLink>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-steel">MC</span>
            <RecordLink href={licensingInsuranceUrl}>{site.mc}</RecordLink>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-steel">Authority</span>
            <span className="text-paper">{site.authority.status} · For-hire · Interstate</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-steel">HQ</span>
            <span className="text-paper">
              {site.address.city}, {site.address.region}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
