import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-graphite-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 md:h-20 md:px-6">
        <Link
          href="/"
          aria-label="KVN Transport Inc. — home"
          className="flex min-h-11 items-center gap-3"
        >
          <Logo className="h-9 w-16 md:h-10 md:w-[71px]" priority />
          <span className="flex flex-col leading-none">
            <span className="font-display wide text-[13px] font-extrabold tracking-tight text-paper sm:text-[15px]">
              KVN TRANSPORT INC.
            </span>
            <span className="label mt-1 text-[9px] text-steel">Lodi, California</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <NavLinks className="hidden lg:flex" />

          <a
            href={`tel:${site.phone.href}`}
            className="hidden min-h-11 items-center gap-2 py-2.5 text-steel transition-colors duration-150 hover:text-paper xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span className="font-mono text-[13px]">{site.phone.display}</span>
          </a>

          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-[2px] bg-signal px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-signal-deep sm:inline-flex"
          >
            Work with us
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
