// Languages the site is offered in. Safe to import from client and server.

export const locales = ["en", "vi", "es", "fr", "zh", "ru", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie that remembers the visitor's choice. */
export const LOCALE_COOKIE = "locale";

/** Each language named in its own script, as visitors look for it. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  es: "Español",
  fr: "Français",
  zh: "中文（简体）",
  ru: "Русский",
  ar: "العربية",
};

/** BCP 47 tags for the <html lang> attribute. */
export const localeTags: Record<Locale, string> = {
  en: "en",
  vi: "vi",
  es: "es",
  fr: "fr",
  zh: "zh-Hans",
  ru: "ru",
  ar: "ar",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function directionOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Replaces {name} placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
