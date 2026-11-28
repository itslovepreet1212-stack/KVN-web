import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";

/** N1b · Canonical SaaS three-section: wordmark, centered links, CTA right. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-6 px-4 md:h-20 md:px-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-3">
          <Logo className="h-9 w-16 md:h-10 md:w-[71px]" priority />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xs font-semibold tracking-tight text-white sm:text-sm">
              KVN TRANSPORT INC.
            </span>
            <span className="label mt-1 text-steel">Lodi, California</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <NavLinks className="hidden lg:flex" />

          <a
            href={`tel:${site.phone.href}`}
            className="hidden min-h-11 items-center gap-2 py-2.5 text-steel transition-colors duration-150 hover:text-white xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span className="record text-[13px]">{site.phone.display}</span>
          </a>

          <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
            Book a load
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
