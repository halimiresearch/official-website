import { notFound } from "next/navigation";
import { socialImage } from "@/components/social-image";
import { isLocale, LOCALES } from "@/lib/i18n";
import { getAllNotes, getNote } from "@/lib/notes";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap(lang => getAllNotes(lang).map(({ slug }) => ({ lang, slug })));
}

export async function GET(_: Request, { params }: RouteContext<"/[lang]/notes/[slug]/cover">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const note = getNote(slug, lang);
  if (!note) notFound();
  return socialImage(note.title);
}
