"use client";

import { useEffect, useLayoutEffect } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const LIGHT_QUERY = "(prefers-color-scheme: light)";

function preferredTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage is blocked: fall back to the system setting.
  }
  return window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

/**
 * Switches between light and dark. Follows the system setting until the
 * visitor picks a theme. The icon is chosen in CSS from `data-theme`, so
 * server and client render the same markup.
 */
export function ThemeToggle({ label, title }: { label: string; title: string }) {
  // React drops the attribute when it remounts <html> in development.
  useLayoutEffect(() => applyTheme(preferredTheme()), []);

  useEffect(() => {
    const query = window.matchMedia(LIGHT_QUERY);
    const sync = () => applyTheme(preferredTheme());
    query.addEventListener("change", sync);
    window.addEventListener("storage", sync); // changed in another tab
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = () => {
    const next: Theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={title}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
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
      >
        <g className="theme-icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
        <path className="theme-icon-moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
