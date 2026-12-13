import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Code } from "next/font/google";

import { localeTags } from "@/app/_lib/i18n/config";
import { getContent } from "@/app/_lib/i18n/server";
import "./globals.css";

const googleSans = Google_Sans({
  // Other scripts it covers (Cyrillic, Arabic, Greek…) are not preloaded but
  // still load when a page uses them.
  subsets: ["latin", "vietnamese"],
  variable: "--font-google-sans",
  // next/font has no metric overrides for Google Sans yet. Fallbacks are
  // listed in --font-sans (globals.css) so Chinese faces come before the
  // generic family.
  adjustFontFallback: false,
  fallback: [],
});

const googleSansCode = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-google-sans-code",
  adjustFontFallback: false,
  fallback: ["Consolas", "monospace"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { t, owner } = await getContent();
  return {
    title: { default: t.meta.siteTitle, template: `%s | ${owner.name}` },
    description: t.meta.siteDescription,
  };
}

// Runs before first paint so the saved (or system) theme never flashes.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)})()`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dir } = await getContent();

  return (
    <html
      lang={localeTags[locale]}
      dir={dir}
      className={`${googleSans.variable} ${googleSansCode.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full font-sans text-foreground">{children}</body>
    </html>
  );
}
