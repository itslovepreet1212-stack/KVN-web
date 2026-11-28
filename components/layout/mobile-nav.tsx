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

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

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
        className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-white">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
            <Link href="/" className="flex min-h-11 items-center gap-3">
              <Logo className="h-9 w-16" />
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                KVN TRANSPORT INC.
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center text-white"
            >
              <span className="sr-only">Close menu</span>
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 px-4 py-6">
            <ul className="flex flex-col">
              {[...navItems, contactItem].map((item) => (
                <li key={item.href} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    className="flex min-h-14 items-center justify-between font-display text-h3 font-semibold tracking-tight text-white"
                  >
                    {item.label}
                    <span aria-hidden className="label text-amber">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-white/10 px-4 py-6">
            <a href={`tel:${site.phone.href}`} className="flex min-h-11 items-center gap-3 text-white">
              <Phone className="h-4 w-4 text-amber" aria-hidden />
              <span className="record text-sm">{site.phone.display}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 break-all text-white">
              <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden />
              <span className="record text-sm">{site.email}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
