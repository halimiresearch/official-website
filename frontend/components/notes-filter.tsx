"use client";

import { useState, type ReactNode } from "react";
import type { NoteMeta } from "@/lib/notes";

type Entry = Pick<NoteMeta, "title" | "description" | "tags" | "date" | "slug" | "kind">;

export function NotesFilter({ entries, children, id }: {
  entries: Entry[];
  children: ReactNode[];
  id: boolean;
}) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [year, setYear] = useState("");
  const [kind, setKind] = useState("");
  const topics = Array.from(new Set(entries.flatMap(n => n.tags))).sort();
  const years = Array.from(new Set(entries.map(n => n.date.slice(0, 4))));
  const visible = entries.map(n =>
    (!topic || n.tags.includes(topic)) &&
    (!year || n.date.startsWith(year)) &&
    (!kind || n.kind === kind) &&
    [n.title, n.description, ...n.tags].join(" ").toLowerCase().includes(q.trim().toLowerCase())
  );
  const count = visible.filter(Boolean).length;
  const field = "min-w-0 min-h-12 border-b border-faint bg-paper px-1 text-base hover:border-accent";

  return (
    <>
      <div className="article-filters mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_0.7fr] [&>label]:grid [&>label]:text-sm">
        <label>{id ? "Cari tulisan" : "Search articles"}
        <input type="search" className={field} value={q} onChange={e => setQ(e.target.value)}
          placeholder={id ? "Judul, ringkasan, atau topik" : "Title, summary or topic"} />
        </label>
        <label>{id ? "Jenis tulisan" : "Type"}
        <select className={field} aria-label={id ? "Jenis tulisan" : "Type"} value={kind} onChange={e => setKind(e.target.value)}>
          <option value="">{id ? "Semua jenis" : "All types"}</option>
          <option value="report">{id ? "Publikasi" : "Publications"}</option>
          <option value="note">{id ? "Catatan teknis" : "Engineering notes"}</option>
        </select>
        </label>
        <label>{id ? "Topik" : "Topic"}
        <select className={field} aria-label={id ? "Topik" : "Topic"} value={topic} onChange={e => setTopic(e.target.value)}>
          <option value="">{id ? "Semua topik" : "All topics"}</option>
          {topics.map(t => <option key={t}>{t}</option>)}
        </select>
        </label>
        <label>{id ? "Tahun" : "Year"}
        <select className={field} aria-label={id ? "Tahun" : "Year"} value={year} onChange={e => setYear(e.target.value)}>
          <option value="">{id ? "Semua tahun" : "All years"}</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </select>
        </label>
      </div>
      <div className="my-3 flex min-h-11 items-center justify-between gap-3 text-sm text-muted">
        <p role="status">{count ? `${count} ${id ? "tulisan" : count === 1 ? "article" : "articles"}` :
          id ? "Tidak ada tulisan yang cocok." : "No articles match these filters."}</p>
        {(q || kind || topic || year) && (
          <button type="button" className="min-h-11 shrink-0 underline underline-offset-4 hover:text-accent"
            onClick={() => { setQ(""); setTopic(""); setYear(""); setKind(""); }}>
            {id ? "Hapus filter" : "Clear filters"}
          </button>
        )}
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {children.filter((_, i) => visible[i])}
      </ul>
    </>
  );
}
