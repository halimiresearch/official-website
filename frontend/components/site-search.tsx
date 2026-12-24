"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Result = { href: string; title: string; keywords?: string };

export function SiteSearch({ entries, id }: { entries: Result[]; id: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(false);
  const label = id ? "Cari di situs" : "Search site";
  const results = active ? entries.filter(({ title, keywords = "" }) =>
    (title + " " + keywords).toLowerCase().includes(query.toLowerCase().trim())) : [];

  function open() {
    if (document.querySelector("dialog[open]")) return;
    setActive(true);
    dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button type="button" aria-keyshortcuts="Control+k Meta+k" onClick={open}
        className="js-only inline-flex min-h-11 min-w-10 items-center justify-center gap-2 text-muted hover:text-accent">
        <span className="sr-only">{label}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
        <kbd className="hidden text-xs xl:inline">Ctrl K</kbd>
      </button>
      <dialog ref={dialog} aria-label={label} onClose={() => { setQuery(""); setActive(false); }}
        className="mx-auto mt-[10dvh] max-h-[80dvh] w-xl max-w-[93vw] border border-border bg-paper p-5 text-ink backdrop:bg-black/55">
        <div className="flex items-center justify-between">
          <label htmlFor="site-search" className="font-bold">{label}</label>
          <button className="min-h-11 px-2 text-sm hover:text-accent" onClick={() => dialog.current?.close()}>{id ? "Tutup" : "Close"}</button>
        </div>
        <input id="site-search" ref={input} type="search" value={query} onChange={e => setQuery(e.target.value)}
          placeholder={id ? "Proyek, bidang riset, tulisan" : "Projects, research areas, articles"}
          className="my-3 w-full border border-faint bg-paper p-3" />
        <p role="status" className="text-sm text-muted">{results.length ? results.length + (id ? " hasil" : " results") :
          id ? "Tidak ada hasil. Coba kata lain." : "No results. Try another term."}</p>
        <ul key={query} className="mt-3 max-h-[44dvh] divide-y divide-border overflow-y-auto">
          {results.map(result => (
            <li key={result.href}>
              <Link prefetch={false} href={result.href} onClick={() => dialog.current?.close()} className="block p-3 hover:bg-surface hover:text-accent focus-visible:-outline-offset-2">{result.title}</Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
