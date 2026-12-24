import { CareersPage } from "@/components/careers-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[lang]/careers">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/careers", dict.careers.index, dict.careers.intro);
}

export default async function Careers({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <CareersPage dict={dict} />;
}
