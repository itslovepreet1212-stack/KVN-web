import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";

/** Precision obsidian header with vector KVN shield and instant dispatch line. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-paper/90 text-ink backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-5 px-4 md:h-20 md:px-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-3">
          <Logo className="h-9 w-[85px] md:h-10 md:w-[95px]" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xs font-semibold tracking-tight text-ink sm:text-sm">
              KVN TRANSPORT INC.
            </span>
            <span className="record mt-1 text-[11px] text-muted">
              USDOT {site.usdot} · {site.address.city}, {site.address.region}
            </span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-3 md:gap-5">
          <NavLinks className="hidden lg:flex" />

          <a
            href={`tel:${site.phone.href}`}
            className="hidden min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-ink-2 transition-colors duration-150 hover:border-white/25 hover:text-ink xl:flex"
          >
            <Phone className="h-3.5 w-3.5 text-amber" aria-hidden />
            <span className="record text-[13px]">{site.phone.display}</span>
          </a>

          <Link href="/broker-onboarding" className="btn btn-primary hidden sm:inline-flex">
            Book a load
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
