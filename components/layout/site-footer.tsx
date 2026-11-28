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
      className="inline-flex min-h-11 items-center gap-1 text-paper underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export async function SiteFooter() {
  return (
    <footer className="border-t border-graphite-line bg-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-12">
          {/* Brand and contact details */}
          <div className="lg:col-span-4">
            <Logo className="h-16 w-[113px]" sizes="120px" />
            <p className="mt-4 font-display wide text-base font-extrabold tracking-tight text-paper">
              {site.legalName}
            </p>
            <p className="label mt-2 text-steel">{site.tagline}</p>

            <address className="mt-6 space-y-3 not-italic text-sm text-steel">
              <p>{site.address.display}</p>
              <p>
                <a
                  href={`tel:${site.phone.href}`}
                  className="inline-flex min-h-11 items-center gap-2 text-paper transition-colors duration-150 hover:text-amber"
                >
                  <Phone className="h-4 w-4 text-amber" aria-hidden />
                  <span className="font-mono">{site.phone.display}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all text-paper transition-colors duration-150 hover:text-amber"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                  <span className="font-mono">{site.email}</span>
                </a>
              </p>
            </address>
          </div>

          {/* Verify us — the public FMCSA records */}
          <div className="lg:col-span-4">
            <h2 className="label text-amber">Verify us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-steel">USDOT</span>
                <ExternalRecordLink href={saferUrl}>{site.usdot}</ExternalRecordLink>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-steel">MC</span>
                <ExternalRecordLink href={licensingInsuranceUrl}>{site.mc}</ExternalRecordLink>
              </li>
              <li className="text-steel">{site.authority.description}</li>
            </ul>
            <p className="mt-4 max-w-sm text-sm text-steel">
              Operating authority, insurance filings and inspection history are public
              records on the FMCSA site.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="md:col-span-1 lg:col-span-2 lg:col-start-9">
            <h2 className="label text-steel">Explore</h2>
            <ul className="mt-4 space-y-1">
              {[...navItems, contactItem].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center text-sm text-paper transition-colors duration-150 hover:text-amber"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal" className="md:col-span-1 lg:col-span-2">
            <h2 className="label text-steel">Legal</h2>
            <ul className="mt-4 space-y-1">
              {legalItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center text-sm text-paper transition-colors duration-150 hover:text-amber"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-graphite-line">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-6 text-xs text-steel md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © <CurrentYear /> {site.legalName}
          </p>
          <p className="font-mono">
            USDOT {site.usdot} · MC-{site.mc}
          </p>
        </div>
      </div>
    </footer>
  );
}
