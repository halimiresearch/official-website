import Link from "next/link";
import { localPath } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ProductsPage({ dict, home = false }: { dict: Dictionary; home?: boolean }) {
  const Heading = home ? "h3" : "h2";
  return (
    <section className={home ? "border-b border-border bg-surface" : "border-b border-border"}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading as={home ? "h2" : "h1"} index={dict.products.index}
            title={dict.products.title} intro={dict.products.intro} />
        </Reveal>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {dict.products.items.map(item => (
            <article key={item.slug} className="grid items-center gap-4 py-7 sm:gap-8 lg:grid-cols-[1fr_1.4fr_auto]">
              <div>
                <p className="text-sm text-muted">{item.status} · {item.language}</p>
                <Heading className="mt-2 text-2xl font-bold tracking-tight">
                  <Link href={localPath(dict.locale, "/products/" + item.slug)}
                    className="underline decoration-accent/60 underline-offset-8 hover:text-accent">
                    {item.name}
                  </Link>
                </Heading>
              </div>
              <p className="max-w-xl leading-7">{item.tagline}</p>
              <a href={item.url} aria-label={item.urlLabel + " " + item.name}
                className="w-fit py-2 text-sm font-semibold text-muted hover:text-accent">
                {item.urlLabel} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
