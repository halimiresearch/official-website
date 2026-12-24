"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { localPath, type Locale } from "@/lib/i18n";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("reading-change", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("reading-change", refresh);
  };
}

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function write(key: string, value: string, notify = true) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
    if (notify) window.dispatchEvent(new Event("reading-change"));
    return true;
  } catch {
    return false;
  }
}

function useValue(key: string) {
  return useSyncExternalStore(subscribe, () => read(key), () => "");
}

function slugs(value: string) {
  return [...new Set(value.split(",").filter(s => /^[a-z0-9-]+$/.test(s)))];
}

const action = "min-h-11 text-sm font-semibold underline underline-offset-4 hover:text-accent";
const warning = (id: boolean) => id ? "Peramban tidak dapat menyimpan perubahan." : "The browser could not save your changes.";

export function ReadingLibrary({ locale, notes }: {
  locale: Locale;
  notes: { slug: string; title: string }[];
}) {
  const id = locale === "id";
  const key = "hr-" + locale;
  const saved = slugs(useValue(key + "-saved"));
  const recent = slugs(useValue(key + "-history"));
  const [error, setError] = useState(false);

  function clear() {
    const ok = recent.every(slug => write(key + "-position-" + slug, "", false));
    setError(!ok || !write(key + "-history", ""));
  }

  return (
    <details className="js-only mt-4 border-y border-border">
      <summary className="py-3 text-sm font-bold hover:text-accent">{id ? "Bacaan saya" : "My reading"}</summary>
      <div className="grid gap-6 pb-6 sm:grid-cols-2">
        {[saved, recent].map((list, i) => {
          const items = list.flatMap(slug => notes.filter(n => n.slug === slug));
          return (
            <section key={i}>
              <h2 className="mb-2 font-bold">{i ? (id ? "Riwayat" : "History") : (id ? "Tersimpan" : "Bookmarks")}</h2>
              {!items.length && <p className="text-sm text-muted">{id ? "Belum ada bacaan." : "No articles yet."}</p>}
              {items.map(n => (
                <Link key={n.slug} prefetch={false} className="block py-2 text-sm leading-6 underline underline-offset-4 hover:text-accent"
                  href={localPath(locale, "/notes/" + n.slug)}>{n.title}</Link>
              ))}
              {i === 1 && recent.length > 0 && <button className={action} onClick={clear}>{id ? "Hapus riwayat" : "Clear history"}</button>}
            </section>
          );
        })}
      </div>
      <p role="status" className="pb-4 text-sm text-muted">{error ? warning(id) :
        id ? "Tersimpan di peramban ini untuk artikel bahasa Indonesia." : "Saved in this browser for English articles."}</p>
    </details>
  );
}

export function ReadingTools({ locale, slug }: { locale: Locale; slug: string }) {
  const id = locale === "id";
  const key = "hr-" + locale;
  const position = key + "-position-" + slug;
  const saved = slugs(useValue(key + "-saved"));
  const marked = saved.includes(slug);
  const storedSize = useValue("hr-font-size");
  const [sessionSize, setSessionSize] = useState("");
  const size = sessionSize || (["16", "20", "22"].includes(storedSize) ? storedSize : "18");
  const [focus, setFocus] = useState(false);
  const [error, setError] = useState(false);
  const [resumed, setResumed] = useState(false);
  const previous = Number(useValue(position));

  useEffect(() => {
    const history = key + "-history";
    const recent = slugs(read(history)).filter(s => s !== slug);
    write(history, [slug, ...recent].join(","));
    const article = document.getElementById("article-body");
    if (!article) return;
    let timer = 0;
    let pending = 0;
    function save() {
      if (pending > 0) write(position, String(pending), false);
      pending = 0;
    }
    function track() {
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const fraction = (80 - rect.top) / rect.height;
      if (fraction <= 0) return;
      pending = Math.min(1, fraction);
      window.clearTimeout(timer);
      timer = window.setTimeout(save, 250);
    }
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("pagehide", save);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", track);
      window.removeEventListener("pagehide", save);
      save();
    };
  }, [key, position, slug]);

  function resume() {
    const rect = document.getElementById("article-body")?.getBoundingClientRect();
    if (!rect) return;
    window.scrollBy({ top: rect.top + previous * rect.height - 80, behavior: "instant" });
    setResumed(true);
  }

  return (
    <div data-reader={focus ? "focus" : "normal"} data-size={size}
      className="js-only border-b border-border bg-paper print:hidden">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2">
        <button className={action} aria-pressed={marked} onClick={() => {
          const next = marked ? saved.filter(s => s !== slug) : [slug, ...saved];
          setError(!write(key + "-saved", next.join(",")));
        }}>{marked ? (id ? "Hapus penanda" : "Remove bookmark") : (id ? "Simpan artikel" : "Bookmark")}</button>
        <label className="flex items-center gap-2 text-sm">{id ? "Ukuran teks" : "Text size"}
          <select className="min-h-10 border-b border-faint bg-paper px-1" value={size} onChange={e => {
            setSessionSize(e.target.value);
            setError(!write("hr-font-size", e.target.value));
          }}>
            {[16, 18, 20, 22].map(n => <option key={n} value={n}>{n} px</option>)}
          </select>
        </label>
        <button className={action} aria-pressed={focus} onClick={() => setFocus(!focus)}>
          {focus ? (id ? "Keluar mode baca" : "Exit reading mode") : (id ? "Mode baca" : "Reading mode")}
        </button>
        <button className={action} onClick={() => window.print()}>{id ? "Cetak / Simpan PDF" : "Print / Save PDF"}</button>
        {!resumed && previous > 0 && previous <= 1 && (
          <button className={action + " text-accent"} onClick={resume}>{id ? "Lanjut membaca" : "Resume reading"}</button>
        )}
      </div>
      {error && <p role="status" className="pb-3 text-sm">{warning(id)}</p>}
    </div>
  );
}
