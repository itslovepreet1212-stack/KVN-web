import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";
import { contactItem, legalItems, navItems } from "./nav-items";
import { Logo } from "./logo";
import { CurrentYear } from "@/components/shared/current-year";

function ExternalRecordLink({ href, children }: { href: string; children: React.ReactNode }) {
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

export async function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-12 w-[114px]" />
            <p className="brand-lockup mt-5 font-display text-lg font-semibold tracking-tight text-ink">
              {site.legalName}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              US authorized for-hire interstate property carrier based in Lodi,
              California. Authority, fleet counts, and insurance filings are verifiable
              directly through federal FMCSA public records.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <nav aria-label="Footer">
              <h2 className="label text-muted">Navigation</h2>
              <ul className="mt-3 flex flex-col">
                {[...navItems, contactItem].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-11 min-w-11 items-center whitespace-nowrap text-sm text-ink-2 transition-colors duration-150 hover:text-amber"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="label text-muted">FMCSA Public Record</h2>
              <ul className="mt-3 flex flex-col gap-1 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-muted">USDOT</span>
                  <ExternalRecordLink href={saferUrl}>{site.usdot}</ExternalRecordLink>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-muted">MC</span>
                  <ExternalRecordLink href={licensingInsuranceUrl}>{site.mc}</ExternalRecordLink>
                </li>
              </ul>
              <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
                <span>{site.authority.description}</span>
              </div>
            </div>

            <div>
              <h2 className="label text-muted">Contact &amp; Address</h2>
              <address className="mt-3 space-y-2 not-italic text-sm">
                <p className="flex items-start gap-2 text-ink-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
                  <span>{site.address.display}</span>
                </p>
                <p>
                  <a
                    href={`tel:${site.phone.href}`}
                    className="inline-flex min-h-11 items-center gap-2 text-ink transition-colors duration-150 hover:text-amber"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                    <span className="record">{site.phone.display}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-11 items-center gap-2 break-all text-ink transition-colors duration-150 hover:text-amber"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                    <span className="record text-xs">{site.email}</span>
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-4">
              {legalItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 min-w-11 items-center whitespace-nowrap text-sm text-ink-2 transition-colors duration-150 hover:text-amber"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="record text-xs text-muted">
              USDOT {site.usdot} · MC-{site.mc} · MCS-150 {site.mcs150Filed}
            </p>
          </div>
          <p className="text-xs text-muted">
            © <CurrentYear /> {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
