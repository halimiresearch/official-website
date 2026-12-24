import { expect, test } from "bun:test";
import { releases } from "./github";

test("only dated, published releases appear in the project history", () => {
  const release = { tag_name: "v1", published_at: "2026-01-01T00:00:00Z" };
  expect(releases([null, release, { ...release, draft: true }, { ...release, published_at: "bad" }])).toEqual([release]);
  expect(releases({ message: "rate limit" })).toEqual([]);
});
