import { notFound } from "next/navigation";
import { socialImage } from "@/components/social-image";
import { products } from "@/content/products";
import { isLocale, LOCALES } from "@/lib/i18n";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap(lang => products.map(({ slug }) => ({ lang, slug })));
}

export async function GET(_: Request, { params }: RouteContext<"/[lang]/products/[slug]/cover">) {
  const { lang, slug } = await params;
  const product = products.find(p => p.slug === slug);
  if (!product || !isLocale(lang)) notFound();
  return socialImage(product.name, product[lang].tagline);
}
