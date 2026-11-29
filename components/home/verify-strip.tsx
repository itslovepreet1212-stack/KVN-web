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
      className="record inline-flex min-h-11 items-center gap-1 text-ink underline decoration-accent-hi decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Verify strip — instant broker vetting bar directly under the hero stage. */
export function VerifyStrip() {
  return (
    <section aria-label="Verify us" className="border-b border-white/10 bg-paper text-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-6">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-accent-hi" aria-hidden="true" />
          <p className="label text-amber">Verify carrier record</p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
          <li className="flex items-center gap-2">
            <span className="label text-muted">USDOT</span>
            <RecordLink href={saferUrl}>{site.usdot}</RecordLink>
          </li>
          <li className="flex items-center gap-2">
            <span className="label text-muted">MC</span>
            <RecordLink href={licensingInsuranceUrl}>{site.mc}</RecordLink>
          </li>
          <li className="flex items-center gap-2">
            <span className="label text-muted">Authority</span>
            <span className="text-ink-2">{site.authority.status} · Interstate General Freight</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="label text-muted">Origin</span>
            <span className="text-ink-2">
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
