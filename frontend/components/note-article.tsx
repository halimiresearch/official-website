import Link from "next/link";
import type { ReactNode } from "react";
import { site, SITE_URL } from "@/content/site";
import type { Dictionary } from "@/lib/dictionary";
import { headingId } from "@/lib/heading";
import { localPath } from "@/lib/i18n";
import { formatNoteDate, getAllNotes, type NoteMeta } from "@/lib/notes";
import { CopyButton } from "./copy-button";
import { Breadcrumbs, JsonLd } from "./json-ld";
import { ScrollProgress } from "./scroll-progress";
import { Tide } from "./tide";
import { ShareArticle } from "./share-article";
import { ReadingTools } from "./reading";

export function NoteArticle({ note, dict, children }: {
  note: NoteMeta;
  dict: Dictionary;
  children: ReactNode;
}) {
  const { locale } = dict;
  const id = locale === "id";
  const url = SITE_URL + localPath(locale, `/notes/${note.slug}`);
  const author = { "@type": "Organization", name: site.brand.name, url: SITE_URL };
  const related = getAllNotes(locale)
    .filter(other => other.slug !== note.slug && other.tags.some(t => note.tags.includes(t)))
    .slice(0, 2);
  const citation = `@misc{halimi-${locale}-${note.slug},
  author = {{Halimi Research}},
  title = {{${note.title.replace(/[&%$#_{}]/g, "\\$&")}}},
  year = {${note.date.slice(0, 4)}},
  url = {${url}}
}`;

  return (
    <>
    <div className="article-crumbs print:hidden">
      <Breadcrumbs locale={locale} parent="/notes" label={dict.notes.title} title={note.title} path={"/notes/" + note.slug} />
    </div>
    <article className="publication mx-auto w-full max-w-6xl px-5 py-16 sm:px-10 lg:py-24">
      <ScrollProgress />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: note.title, description: note.description, datePublished: note.date, image: url + "/cover",
        inLanguage: locale, author, publisher: author, mainEntityOfPage: url,
      }} />
      <div className="relative flex items-center justify-between gap-6 border-b border-border pb-9">
        <div>
          <p className="text-sm font-bold text-accent">
            {note.kind === "report" ? (id ? "Laporan pengujian" : "Test report") : dict.notes.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{note.title}</h1>
          <p className="mt-6 text-sm leading-7 text-muted">
            <Link className="underline underline-offset-4 hover:text-accent" href={localPath(locale, "/people")}>{site.brand.name}</Link>
            {" · "}<time dateTime={note.date}>{formatNoteDate(note.date, locale)}</time>
            {" · "}{note.minutes} {id ? "menit baca" : "min read"}
          </p>
        </div>
        <Tide name={note.slug} />
      </div>
      <ReadingTools key={note.slug} locale={locale} slug={note.slug} />
      <div className="grid gap-10 pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <aside className="self-start lg:sticky lg:top-10 print:hidden">
          {note.headings.length > 0 && (
            <nav aria-label={id ? "Daftar isi" : "Contents"}>
              <h2 className="mb-4 font-bold">{id ? "Daftar isi" : "Contents"}</h2>
              {note.headings.map(title => (
                <a className="block border-l border-border py-2 pl-4 text-sm text-muted hover:border-accent hover:text-accent" key={title} href={`#${headingId(title)}`}>{title}</a>
              ))}
            </nav>
          )}
          {note.kind === "report" && (
            <a className="mt-6 inline-block py-2 text-sm font-bold underline underline-offset-4 hover:text-accent" href={`/reports/${note.slug}-${locale}.pdf`} download>
              {id ? "Unduh PDF" : "Download PDF"}
            </a>
          )}
        </aside>
        <div className="min-w-0 max-w-[68ch]">
          <div id="article-body" className="text-lg [&>:first-child]:mt-0">{children}</div>
          <ShareArticle id={id} title={note.title} url={url} />
          <details className="mt-10 border-y border-border py-5 print:hidden">
            <summary className="font-semibold hover:text-accent">{id ? "Kutip tulisan ini" : "Cite this article"} (BibTeX)</summary>
            <pre className="my-4 whitespace-pre-wrap wrap-anywhere bg-surface p-4 text-sm">{citation}</pre>
            <CopyButton text={citation} label={id ? "Salin BibTeX" : "Copy BibTeX"} id={id} />
          </details>
          <div className="mt-10 print:hidden">
            {related.length > 0 && <h2 className="font-bold">{id ? "Topik terkait" : "Related topics"}</h2>}
            {related.map(n => <Link className="block py-3 font-semibold text-muted hover:text-accent" key={n.slug} href={localPath(locale, `/notes/${n.slug}`)}>{n.title}</Link>)}
            <Link className="mt-5 inline-block font-semibold underline underline-offset-4 hover:text-accent" href={localPath(locale, "/notes")}>{dict.notes.backToAll}</Link>
          </div>
        </div>
      </div>
    </article>
    </>
  );
}
