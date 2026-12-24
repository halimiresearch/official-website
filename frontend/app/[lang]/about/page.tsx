import { AboutPage } from "@/components/about-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[lang]/about">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/about", dict.about.index, dict.about.body);
}

export default async function About({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <AboutPage dict={dict} />;
}
