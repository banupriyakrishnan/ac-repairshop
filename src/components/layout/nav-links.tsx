"use client";

// Client component: it needs usePathname() (a browser-side hook) to know
// which page is open, so the current menu item can be highlighted.

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function NavLinks({
  orientation = "horizontal",
  onNavigate,
}: {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void; // used by the mobile menu to close itself
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul
        className={cn(
          orientation === "horizontal"
            ? "flex items-center gap-1"
            : "flex flex-col gap-1",
        )}
      >
        {mainNav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2 text-[15px] font-medium transition-colors",
                  active
                    ? "bg-secondary text-primary"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground",
                  orientation === "vertical" && "px-4 py-3 text-base",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Plain links rendered while NavLinks is suspended (same look, no highlight). */
export function NavLinksFallback() {
  return (
    <ul className="flex items-center gap-1">
      {mainNav.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="block rounded-lg px-3 py-2 text-[15px] font-medium text-foreground/80"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
