import { notFound } from "next/navigation";
import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { SectionHeading } from "@/components/section-heading";
import { companyPages, sections } from "@/content/company";
import { isLocale, localPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[lang]/[section]">;
export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map(section => ({ section }));
}

async function content(params: Props["params"]) {
  const { lang, section } = await params;
  const slug = sections.find(s => s === section);
  if (!slug || !isLocale(lang)) notFound();
  return { lang, slug, ...companyPages(lang)[slug] };
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug, title, intro } = await content(params);
  return pageMetadata(lang, "/" + slug, title, intro);
}

export default async function CompanyPage({ params }: Props) {
  const { lang, slug, title, intro, entries } = await content(params);
  const linkStyle = "mt-4 inline-block py-2 text-sm font-bold underline underline-offset-4 hover:text-accent";
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-10 lg:py-24">
      <SectionHeading as="h1" title={title} intro={intro} index="Halimi Research" />
      {slug === "brand" && (
        <div className="mt-10 flex items-center justify-center gap-3 border border-border bg-white py-14 text-2xl font-bold tracking-tight text-[#111] sm:text-4xl">
          HalimiResearch <LogoMark className="size-10 text-[#d42a20]" />
        </div>
      )}
      <div className="mt-12 divide-y divide-border border-y border-border">
        {entries.map(({ heading, body, href, link }, index) => slug === "timeline" ? (
          <details key={heading} name="milestones" open={index === entries.length - 1} className="group relative ml-2 border-l border-border pl-6">
            <summary className="flex list-none items-center justify-between py-6 text-lg font-bold hover:text-accent group-open:text-accent">
              <span aria-hidden="true" className="absolute -left-1.5 size-3 rounded-full border border-faint bg-paper group-open:border-accent group-open:bg-accent" />
              {heading}<span aria-hidden="true" className="text-xl group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl leading-8">{body}</p>
            {href && <a className={linkStyle + " mb-6"} href={href.startsWith("/") ? localPath(lang, href) : href}>{link}</a>}
          </details>
        ) : (
          <div key={heading} className="grid gap-4 py-9 md:grid-cols-[1fr_2fr] md:gap-12">
            <h2 className="text-xl font-bold tracking-tight">{heading}</h2>
            <div>
              <p className="max-w-2xl leading-8 text-muted">{body}</p>
              {href && (href.startsWith("/") && !href.includes(".") ?
                <Link className={linkStyle} href={localPath(lang, href)}>{link}</Link> :
                <a className={linkStyle} href={href} download={/\.(svg|pdf)$/.test(href)}>{link}</a>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
