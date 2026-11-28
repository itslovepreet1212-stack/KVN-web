"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail } from "lucide-react";
import { site } from "@/content/site";
import { navItems, contactItem } from "./nav-items";
import { Logo } from "./logo";

/** Full-screen menu for small screens. Closes on navigation and Escape. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close whenever the route changes — React's "adjust state during
  // render" pattern (no effect needed).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // Lock page scroll and listen for Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 items-center justify-center text-paper lg:hidden"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-graphite-line px-4">
            <Link href="/" aria-label="KVN Transport Inc. — home" className="flex min-h-11 items-center gap-3">
              <Logo className="h-9 w-16" />
              <span className="font-display wide text-[13px] font-extrabold tracking-tight text-paper">
                KVN TRANSPORT INC.
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center text-paper"
            >
              <span className="sr-only">Close menu</span>
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 px-4 py-6">
            <ul className="flex flex-col">
              {[...navItems, contactItem].map((item) => (
                <li key={item.href} className="border-b border-graphite-line">
                  <Link
                    href={item.href}
                    className="flex min-h-14 items-center justify-between font-display text-h3 font-semibold tracking-tight text-paper"
                  >
                    {item.label}
                    <span aria-hidden className="label text-signal">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-graphite-line px-4 py-6">
            <a
              href={`tel:${site.phone.href}`}
              className="flex min-h-11 items-center gap-3 text-paper"
            >
              <Phone className="h-4 w-4 text-amber" aria-hidden />
              <span className="font-mono text-sm">{site.phone.display}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-11 items-center gap-3 break-all text-paper"
            >
              <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden />
              <span className="font-mono text-sm">{site.email}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
