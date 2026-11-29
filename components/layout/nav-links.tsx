"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "./nav-items";
import { cn } from "@/lib/utils";

/** Desktop navigation. Active page receives a precision signal-red underline. */
export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <ul className={cn("flex items-center gap-4 xl:gap-6", className)}>
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex min-h-11 items-center whitespace-nowrap px-1 py-2.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink",
                active && "text-ink after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-accent-hi",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
