import { notFound } from "next/navigation";
import { ProductDetailPage } from "@/components/product-detail-page";
import { routeDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/content/products";

type Props = PageProps<"/[lang]/products/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const dict = routeDictionary(lang);
  const item = dict.products.items.find((i) => i.slug === slug);
  if (!item) notFound();
  return pageMetadata(dict.locale, `/products/${slug}`, item.name, item.tagline);
}

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params;
  return <ProductDetailPage slug={slug} dict={routeDictionary(lang)} />;
}
