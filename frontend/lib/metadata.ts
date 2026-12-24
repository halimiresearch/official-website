import type { Metadata } from "next";
import { site } from "@/content/site";
import { localPath, type Locale } from "./i18n";

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  published?: string,
): Metadata {
  const canonical = localPath(locale, path);
  const customCover = published || path.startsWith("/products/");
  const social = {
    title,
    description,
    images: [{ url: customCover ? `${canonical}/cover` : "/opengraph-image", width: 1200, height: 630, alt: customCover ? title : site.brand.name }],
  };
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { en: path, id: localPath("id", path), "x-default": path },
      types: { "application/rss+xml": localPath(locale, "/rss.xml") },
    },
    openGraph: {
      ...social,
      url: canonical,
      siteName: site.brand.name,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? "en_US" : "id_ID",
      ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
