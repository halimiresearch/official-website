import { SITE_URL, site } from "@/content/site";
import Link from "next/link";
import { localPath, type Locale } from "@/lib/i18n";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ locale, parent, label, title, path }: {
  locale: Locale; parent: string; label: string; title: string; path: string;
}) {
  const home = locale === "id" ? "Beranda" : "Home";
  const links = [[home, "/"], [label, parent], [title, path]];
  return (
    <nav aria-label={locale === "id" ? "Jejak navigasi" : "Breadcrumb"} className="mx-auto w-full max-w-7xl px-4 pt-6 text-sm text-muted sm:px-8">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: links.map(([name, href], i) => ({
          "@type": "ListItem", position: i + 1, name, item: SITE_URL + localPath(locale, href),
        })),
      }} />
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 leading-6">
        {links.map(([name, href], i) => (
          <li key={href}>
            {i > 0 && <span aria-hidden="true" className="mr-3">/</span>}
            {i === links.length - 1 ? <span aria-current="page">{name}</span> :
              <Link prefetch={false} className="underline underline-offset-4 hover:text-accent" href={localPath(locale, href)}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand.name,
    url: SITE_URL,
    description: site.seo.description,
    email: site.contact.email,
    sameAs: site.contact.socials.map((s) => s.url),
  };

  return <JsonLd data={data} />;
}
