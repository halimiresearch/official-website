import { headingId } from "./heading";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { DEFAULT_LOCALE, type Locale } from "./i18n";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  kind: "report" | "note";
  minutes: number;
  headings: string[];
};

export function parseNote(slug: string, raw: string): NoteMeta {
  const { data, content } = matter(raw);
  const { title, date, description, tags, kind = "note" } = data;
  if (
    !SLUG_PATTERN.test(slug) || !content.trim() ||
    (kind !== "report" && kind !== "note") ||
    typeof title !== "string" || !title.trim() ||
    typeof description !== "string" || !description.trim() ||
    typeof date !== "string" || !DATE_PATTERN.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    !Array.isArray(tags) || tags.some((tag) => typeof tag !== "string" || !tag.trim())
  ) {
    throw new Error(`Invalid note slug or frontmatter: ${slug}`);
  }
  const prose = content.replace(/```[\s\S]*?```/g, "");
  const headings = Array.from(prose.matchAll(/^## (.+)$/gm), match => match[1].trim());
  if (new Set(headings.map(headingId)).size !== headings.length) {
    throw new Error(`Duplicate section heading in ${slug}`);
  }
  const minutes = Math.max(1, Math.ceil(prose.trim().split(/\s+/).length / 200));
  return { slug, title, date, description, tags, kind, minutes, headings };
}

// Invalid dates fall back to the raw string so a bad frontmatter date
// never crashes a page.
export function formatNoteDate(
  iso: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
): string {
  const time = Date.parse(`${iso}T00:00:00`);
  if (Number.isNaN(time)) return iso;
  return new Date(time).toLocaleDateString(
    locale === "id" ? "id-ID" : "en-US",
    options,
  );
}

export function getNoteYear(iso: string): string {
  const time = Date.parse(`${iso}T00:00:00`);
  return Number.isNaN(time) ? iso : String(new Date(time).getFullYear());
}

export const getAllNotes = cache((locale: Locale = DEFAULT_LOCALE): NoteMeta[] => {
  const dir = locale === DEFAULT_LOCALE ? NOTES_DIR : path.join(NOTES_DIR, locale);
  return fs.readdirSync(dir)
    .filter((file) => /\.mdx?$/i.test(file))
    .map((file) => {
      if (!file.endsWith(".mdx")) throw new Error(`Expected .mdx: ${file}`);
      return parseNote(file.slice(0, -4), fs.readFileSync(path.join(dir, file), "utf8"));
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
});

export function getNote(slug: string, locale: Locale = DEFAULT_LOCALE): NoteMeta | null {
  if (!SLUG_PATTERN.test(slug)) return null;
  return getAllNotes(locale).find((note) => note.slug === slug) ?? null;
}
