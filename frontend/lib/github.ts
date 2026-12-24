type Release = { tag_name: string; published_at: string };

export function releases(data: unknown): Release[] {
  if (!Array.isArray(data)) return [];
  return data.filter(item => item && !item.draft && typeof item.tag_name === "string" &&
    typeof item.published_at === "string" && Number.isFinite(Date.parse(item.published_at)));
}

export async function repository(project: { url: string; language: string; license: string }) {
  const api = "https://api.github.com/repos" + new URL(project.url).pathname;
  async function read(path: string) {
    try {
      const response = await fetch(api + path, { signal: AbortSignal.timeout(5000) });
      if (!response.ok) throw new Error(String(response.status));
      return await response.json();
    } catch (error) {
      console.warn("GitHub metadata unavailable", api + path, String(error));
      return null;
    }
  }
  const [repo, history] = await Promise.all([read(""), read("/releases?per_page=5")]);
  return {
    language: typeof repo?.language === "string" ? repo.language : project.language,
    license: typeof repo?.license?.spdx_id === "string" ? repo.license.spdx_id : project.license,
    archived: repo?.archived === true,
    history: releases(history),
  };
}
