"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useOptimistic, useRef, useState, useTransition } from "react";

import {
  directionOf,
  isLocale,
  LOCALE_COOKIE,
  localeNames,
  locales,
  localeTags,
  type Locale,
} from "@/app/_lib/i18n/config";

const ONE_YEAR = 60 * 60 * 24 * 365;

function savedLocale() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
  return match && isLocale(match[1]) ? match[1] : undefined;
}

/** Saves the choice and flips the page's language and direction at once. */
function applyLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  document.documentElement.lang = localeTags[locale];
  document.documentElement.dir = directionOf(locale);
}

/**
 * Drop-down that switches the site language. The choice is saved in a
 * cookie and the server re-renders the page in that language.
 */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  // The language just picked, shown at once while the server re-renders.
  const [current, setCurrent] = useOptimistic(locale);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Close on a click or tap outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Opening moves focus to the current language.
  useEffect(() => {
    if (open) itemRefs.current[locales.indexOf(current)]?.focus();
  }, [open, current]);

  // Another tab may have changed the language: catch up when this one is
  // looked at again, so a page never mixes two languages.
  useEffect(() => {
    const sync = () => {
      if (document.visibilityState !== "visible") return;
      const saved = savedLocale();
      if (saved && saved !== locale) {
        applyLocale(saved);
        router.refresh();
      }
    };
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [locale, router]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const choose = (next: Locale) => {
    close();
    if (next === current) return;
    applyLocale(next);
    // The server re-renders every component in the new language.
    startTransition(() => {
      setCurrent(next);
      router.refresh();
    });
  };

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const items = itemRefs.current;
    const current = items.findIndex((item) => item === document.activeElement);
    const focusAt = (index: number) => items[(index + items.length) % items.length]?.focus();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusAt(current + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusAt(current - 1);
        break;
      case "Home":
        event.preventDefault();
        focusAt(0);
        break;
      case "End":
        event.preventDefault();
        focusAt(items.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${localeNames[current]} (${current.toUpperCase()})`}
        aria-expanded={open}
        aria-controls={menuId}
        title={label}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-3 text-foreground transition hover:border-brand/50 hover:bg-hover aria-expanded:border-brand/50"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={pending ? "motion-safe:animate-spin" : undefined}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
        <span aria-hidden="true" className="hidden text-xs font-semibold uppercase sm:inline">
          {current}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`hidden transition-transform duration-200 sm:block ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <ul
          id={menuId}
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          className="rise absolute end-0 top-full z-50 mt-2 w-56 rounded-2xl border border-line bg-raised p-1.5 shadow-[0_24px_60px_-12px_var(--shadow)]"
          style={{ animationDuration: "0.18s" }}
        >
          {locales.map((code, i) => {
            const active = code === current;
            return (
              <li key={code}>
                <button
                  ref={(node) => {
                    itemRefs.current[i] = node;
                  }}
                  type="button"
                  lang={localeTags[code]}
                  aria-current={active ? "true" : undefined}
                  onClick={() => choose(code)}
                  className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-start text-sm transition ${
                    active
                      ? "bg-hover font-semibold text-foreground"
                      : "text-muted hover:bg-hover hover:text-foreground focus-visible:bg-hover focus-visible:text-foreground"
                  }`}
                >
                  <span dir={directionOf(code)}>{localeNames[code]}</span>
                  {active ? (
                    <span aria-hidden="true" className="sparkle text-sm" />
                  ) : (
                    <span aria-hidden="true" className="text-[11px] uppercase tracking-wider text-muted/70">
                      {code}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
