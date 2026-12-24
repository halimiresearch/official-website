import { SITE_URL, site } from "@/content/site";
import { getAllNotes } from "@/lib/notes";
import { localPath, type Locale } from "./i18n";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function feed(locale: Locale) {
  const url = SITE_URL + localPath(locale, "/notes");
  const items = getAllNotes(locale)
    .map(
      (note) => `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${url}/${note.slug}</link>
      <guid>${url}/${note.slug}</guid>
      <pubDate>${new Date(`${note.date}T00:00:00Z`).toUTCString()}</pubDate>
      ${note.description ? `<description>${escapeXml(note.description)}</description>` : ""}
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.brand.name)}, ${locale === "id" ? "Catatan Riset" : "Research Notes"}</title>
    <link>${url}</link>
    <language>${locale}</language>
    <description>${escapeXml(locale === "id" ? "Laporan dan catatan teknis Halimi Research" : site.seo.description)}</description>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "text/xml; charset=utf-8" },
  });
}
