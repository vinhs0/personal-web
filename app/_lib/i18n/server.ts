// Server-only helpers: which language this request should render in.

import { cookies, headers } from "next/headers";
import { cache } from "react";

import { defaultLocale, isLocale, LOCALE_COOKIE, locales, type Locale } from "@/app/_lib/i18n/config";
import { buildContent } from "@/app/_lib/portfolio-content";

/** Best match for an Accept-Language header, e.g. "vi-VN,vi;q=0.9,en;q=0.8". */
function fromAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    // q=0 means "not acceptable"
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    // Only Simplified Chinese is offered; Traditional readers get English.
    if (/^zh-(tw|hk|mo|hant)/.test(tag)) continue;
    const primary = tag.split("-")[0];
    const match = locales.find((locale) => locale === primary);
    if (match) return match;
  }
  return undefined;
}

/**
 * The visitor's chosen language (cookie), else their browser's preferred
 * one, else English. Cached for the length of one request.
 */
export const getLocale = cache(async (): Promise<Locale> => {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;
  return fromAcceptLanguage((await headers()).get("accept-language")) ?? defaultLocale;
});

export const getContent = cache(async () => buildContent(await getLocale()));
