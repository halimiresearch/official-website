import { feed } from "@/lib/rss";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "id" }];
}
export function GET() {
  return feed("id");
}
