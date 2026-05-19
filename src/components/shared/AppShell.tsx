"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { HeaderAuthNav } from "@/components/shared/HeaderAuthNav";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

const primaryNavItems = [
  { href: "/blog", label: "Blog" },
  { href: "/topics", label: "Topics" },
  { href: "/tags", label: "Tags" },
  { href: "/series", label: "Series" },
  { href: "/search", label: "Search" },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="bg-background/90 sticky top-0 z-50 border-b backdrop-blur">
        <div className="mx-auto grid min-h-14 w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-2 sm:flex sm:h-14 sm:flex-nowrap sm:py-0">
          <Link
            aria-current={pathname === "/" ? "page" : undefined}
            className={cn(
              "focus-visible:ring-ring/50 order-1 rounded-md px-1.5 py-1 font-semibold focus-visible:ring-3 focus-visible:outline-none",
              pathname === "/" && "text-primary"
            )}
            href="/"
          >
            Nam Notes
          </Link>
          <div className="order-2 ml-auto flex items-center gap-2 sm:order-3 sm:ml-0">
            <HeaderAuthNav />
            <ThemeToggle />
          </div>
          <nav
            aria-label="Primary"
            className="order-3 col-span-2 flex w-full items-center gap-2 overflow-x-auto pb-1 sm:order-2 sm:col-span-1 sm:w-auto sm:flex-1 sm:justify-end sm:overflow-visible sm:pb-0"
          >
            {primaryNavItems.map((item) => {
              const isActive = isActivePath(pathname, item.href);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    isActive &&
                      "bg-muted text-foreground hover:bg-muted dark:bg-muted/60 shadow-xs"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
