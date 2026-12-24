import { ContactPage } from "@/components/contact-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[lang]/contact">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/contact", dict.contact.index, dict.contact.body);
}

export default async function Contact({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <ContactPage dict={dict} />;
}
