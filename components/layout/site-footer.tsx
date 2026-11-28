import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";
import { contactItem, legalItems, navItems } from "./nav-items";
import { Logo } from "./logo";
import { CurrentYear } from "@/components/shared/current-year";

/** External FMCSA link: opens in a new tab, announced to screen readers. */
function ExternalRecordLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-white underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Ft1 · Mast-headed — wordmark and tagline, small links, record line below. */
export async function SiteFooter() {
  const analyticsEnabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo className="h-14 w-[99px]" sizes="120px" />
            <p className="mt-4 font-display text-base font-semibold tracking-tight text-white">
              {site.legalName}
            </p>
            <p className="label mt-2 text-amber">{site.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-steel">
              US for-hire motor carrier. Authority, insurance filings and inspection
              history are public records.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-8">
            <nav aria-label="Footer">
              <h2 className="label text-steel">Explore</h2>
              <ul className="mt-3 flex flex-col">
                {[...navItems, contactItem].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-11 min-w-11 items-center whitespace-nowrap text-sm text-white transition-colors duration-150 hover:text-amber"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="label text-steel">Public record</h2>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-steel">USDOT</span>
                  <ExternalRecordLink href={saferUrl}>{site.usdot}</ExternalRecordLink>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-steel">MC</span>
                  <ExternalRecordLink href={licensingInsuranceUrl}>{site.mc}</ExternalRecordLink>
                </li>
              </ul>
              <p className="mt-3 max-w-xs text-sm text-steel">{site.authority.description}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-steel md:flex-row md:items-center md:justify-between">
          <address className="space-y-2 not-italic">
            <p>{site.address.display}</p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={`tel:${site.phone.href}`}
                className="inline-flex min-h-11 items-center gap-2 text-white transition-colors duration-150 hover:text-amber"
              >
                <Phone className="h-4 w-4 text-amber" aria-hidden />
                <span className="record">{site.phone.display}</span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center gap-2 break-all text-white transition-colors duration-150 hover:text-amber"
              >
                <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                <span className="record">{site.email}</span>
              </a>
            </p>
          </address>

          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-4">
              {legalItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 min-w-11 items-center whitespace-nowrap text-sm text-white transition-colors duration-150 hover:text-amber"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="record text-xs">USDOT {site.usdot} · MC-{site.mc}</p>
            <p className="text-xs">
              © <CurrentYear /> {site.legalName}
            </p>
          </div>
        </div>

        {analyticsEnabled && (
          <p className="mt-4 text-xs text-steel">
            Privacy-friendly analytics are enabled. See our{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
              privacy notice
            </Link>
            .
          </p>
        )}
      </div>
    </footer>
  );
}
