import { sections } from "@/content/company";
import { research } from "@/content/research";
import type { MetadataRoute } from "next";
import { SITE_URL, site } from "@/content/site";
import { getAllNotes } from "@/lib/notes";
import { LOCALES, localPath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...research.map(({ slug }) => "/research/" + slug),
    ...sections.map(section => `/${section}`),
    "/", "/about", "/products", "/notes", "/careers", "/contact",
    ...site.products.items.map(({ slug }) => `/products/${slug}`),
    ...getAllNotes().map(({ slug }) => `/notes/${slug}`),
  ];

  return paths.flatMap((path) => LOCALES.map((locale) => ({
    url: SITE_URL + localPath(locale, path),
    alternates: { languages: { en: SITE_URL + path, id: SITE_URL + localPath("id", path) } },
  })));
}
