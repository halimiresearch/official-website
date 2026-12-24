import { notFound } from "next/navigation";
import { NoteArticle } from "@/components/note-article";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { getAllNotes, getNote } from "@/lib/notes";

type Props = PageProps<"/[lang]/notes/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllNotes().map(({ slug }) => ({ slug }));
}

async function article(params: Props["params"]) {
  const { lang, slug } = await params;
  const dict = routeDictionary(lang);
  const note = getNote(slug, dict.locale);
  if (!note) notFound();
  return { dict, note };
}

export async function generateMetadata({ params }: Props) {
  const { dict, note } = await article(params);
  return pageMetadata(dict.locale, `/notes/${note.slug}`, note.title, note.description, note.date);
}

export default async function NotePage({ params }: Props) {
  const { dict, note } = await article(params);
  const { default: Content } = dict.locale === "id"
    ? await import(`@/content/notes/id/${note.slug}.mdx`)
    : await import(`@/content/notes/${note.slug}.mdx`);

  return (
    <NoteArticle note={note} dict={dict} locale={dict.locale}>
      <Content />
    </NoteArticle>
  );
}
