import { ProductsPage } from "@/components/products-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[lang]/products">;

export async function generateMetadata({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return pageMetadata(dict.locale, "/products", dict.products.index, dict.products.intro);
}

export default async function Products({ params }: Props) {
  const dict = routeDictionary((await params).lang);
  return <ProductsPage dict={dict} />;
}
