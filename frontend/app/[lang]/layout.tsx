import { ThemeInit } from "@/components/theme-init";
import type { Metadata, Viewport } from "next";
import { jakarta } from "@/lib/font";
import "../globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OrganizationJsonLd } from "@/components/json-ld";
import { HeaderDropdownDismiss } from "@/components/header-dropdown-dismiss";
import { routeDictionary } from "@/lib/dictionary";
import { LOCALES } from "@/lib/i18n";
import { SITE_URL, site } from "@/content/site";


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: {
    default: site.seo.title,
    template: "%s | Halimi Research",
  },
  description: site.seo.description,
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const dict = routeDictionary((await params).lang);
  const { locale } = dict;

  return (
    <html suppressHydrationWarning lang={locale} data-scroll-behavior="smooth" className={`${jakarta.variable} h-full`}>
      <head><ThemeInit /></head>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          {dict.header.skip}
        </a>
        <OrganizationJsonLd />
        <HeaderDropdownDismiss />
        <SiteHeader dict={dict} />
        <main id="main-content" className="flex flex-1 flex-col">{children}</main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}
