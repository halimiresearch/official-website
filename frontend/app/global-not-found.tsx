import "./globals.css";
import { NotFoundContent } from "@/components/not-found-content";
import { site } from "@/content/site";
import { getDictionary } from "@/lib/dictionary";
import { jakarta } from "@/lib/font";

export const metadata = {
  title: "404 | Halimi Research",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={jakarta.variable}>
      <body className="font-sans">
        <NotFoundContent
          wordmark={site.brand.wordmark}
          en={getDictionary("en").notFound}
          id={getDictionary("id").notFound}
        />
      </body>
    </html>
  );
}
