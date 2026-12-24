import { NotesIndexPage } from "@/components/notes-index-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { getAllNotes } from "@/lib/notes";

type Props = PageProps<"/[lang]/notes">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/notes", dict.notes.title, dict.notes.intro);
}

export default async function NotesIndex({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <NotesIndexPage dict={dict} notes={getAllNotes(dict.locale)} locale={dict.locale} />;
}
