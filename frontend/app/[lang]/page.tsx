import { HomePage } from "@/components/home-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { getAllNotes } from "@/lib/notes";

type Props = PageProps<"/[lang]">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/", dict.locale === "en" ? "Research and Innovation" : "Riset dan Inovasi", dict.home.description);
}

export default async function Home({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <HomePage dict={dict} notes={getAllNotes(dict.locale)} />;
}
