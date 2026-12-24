import { describe, expect, test } from "bun:test";
import { getDictionary } from "./dictionary";
import { getNote } from "./notes";
import { research } from "@/content/research";

function keys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    expect(value.length).toBeGreaterThan(0);
    return value.flatMap((item, i) => keys(item, `${prefix}[${i}]`));
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value);
    expect(entries.length).toBeGreaterThan(0);
    return entries.flatMap(([k, v]) => [`${prefix}.${k}`, ...keys(v, `${prefix}.${k}`)]);
  }
  return [];
}

describe("dictionaries", () => {
  test("research pages link each focus area to a translated note and product", () => {
    for (const lang of ["en", "id"] as const) {
      const dict = getDictionary(lang);
      expect(dict.focus.map(f => f.slug)).toEqual(research.map(r => r.slug));
      for (const topic of research) {
        expect(getNote(topic.note, lang)).not.toBeNull();
        expect(dict.products.items.some(p => p.slug === topic.product)).toBe(true);
      }
    }
  });
  test("en and id share the same shape", () => {
    const enKeys = keys(getDictionary("en")).sort();
    const idKeys = keys(getDictionary("id")).sort();
    expect(idKeys).toEqual(enKeys);
  });

  test("every nav target is internal", () => {
    for (const locale of ["en", "id"] as const) {
      for (const group of getDictionary(locale).header.nav) {
        for (const item of group.children) {
          expect(item.href.startsWith("/")).toBe(true);
        }
      }
    }
  });

  test("product slugs are unique and referenced notes exist", () => {
    const dict = getDictionary("en");
    expect(dict.products.items.length).toBeGreaterThan(0);
    const slugs = dict.products.items.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const item of dict.products.items) {
      expect(item.slug.length).toBeGreaterThan(0);
      expect(item.url.startsWith("https://")).toBe(true);
      if (item.noteSlug) expect(getNote(item.noteSlug)).not.toBeNull();
    }
  });
});
