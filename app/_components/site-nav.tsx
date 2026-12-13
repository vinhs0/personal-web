"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/app/_components/theme-toggle";
import { navItems, owner } from "@/app/_lib/portfolio-content";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-line bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="perspective">
            <span className="gem-ring flex h-10 w-10 items-center justify-center rounded-full bg-surface text-sm font-semibold transition-transform duration-500 group-hover:[transform:rotateY(360deg)]">
              <span className="text-gradient">{owner.initials}</span>
            </span>
          </span>
          <span className="flex flex-col">
            <span className="text-base font-semibold leading-none text-foreground">
              {owner.name}
            </span>
            <span className="mt-1 text-xs text-muted">{owner.role}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="glass flex items-center gap-1 rounded-full p-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm transition duration-200 ${
                      active
                        ? "gem-fill font-semibold shadow-[0_6px_20px_-6px_color-mix(in_srgb,var(--gem-2)_70%,transparent)]"
                        : "font-medium text-muted hover:bg-hover hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            href="/contact"
            className="gem-ring hidden min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground transition hover:bg-hover lg:inline-flex"
          >
            <span aria-hidden="true" className="sparkle" />
            Hire me
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="px-6 pb-5 pt-1 md:hidden">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm ${
                      active
                        ? "gem-fill font-semibold"
                        : "font-medium text-muted hover:bg-hover hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
