import { ProductConsole, RulesPreview } from "./product-console";
import { halimiSOC } from "@/content/products";
import { repository } from "@/lib/github";
import { Tide } from "./tide";
import { Breadcrumbs, JsonLd } from "./json-ld";
import { SITE_URL } from "@/content/site";
import { research } from "@/content/research";
import { localPath } from "@/lib/i18n";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/dictionary";

export async function ProductDetailPage({
  slug,
  dict,
}: {
  slug: string;
  dict: Dictionary;
}) {
  const d = dict.productDetail;
  const project = dict.products.items.find((i) => i.slug === slug);
  if (!project) notFound();
  const id = dict.locale === "id";
  const repo = await repository(project);
  const soc = slug === halimiSOC.slug;
  const path = "/products/" + slug;
  const url = SITE_URL + localPath(dict.locale, path);

  return (
    <>
      <Breadcrumbs locale={dict.locale} parent="/products" label={dict.products.index} title={project.name} path={path} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": ["SoftwareApplication", "SoftwareSourceCode"],
        name: project.name, url, description: project.description, inLanguage: dict.locale,
        image: url + "/cover", codeRepository: project.url, programmingLanguage: repo.language,
        applicationCategory: soc ? "SecurityApplication" : slug === "atenechat" ? "CommunicationApplication" : "DeveloperApplication",
        operatingSystem: slug === "atenechat" ? "Android" : undefined,
        license: "https://spdx.org/licenses/" + project.license + ".html",
      }} />
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-8 lg:grid-cols-[2fr_3fr] lg:py-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">
              {soc ? d.caseStudy : project.typeValue}
            </p>
            <span aria-hidden="true" className="mt-2 block h-px w-10 bg-accent" />
            <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-ink sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              {project.tagline}
            </p>
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-bold tracking-[0.18em] text-faint uppercase">
                  {d.statusLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-accent">
                  {repo.archived ? (id ? "Diarsipkan" : "Archived") : project.status}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.18em] text-faint uppercase">
                  {d.fieldLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {project.fieldValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.18em] text-faint uppercase">
                  {d.typeLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {project.typeValue}
                </dd>
              </div>
            </dl>
          </Reveal>
          {soc ? <RulesPreview locale={dict.locale} /> : (
            <div className="relative border-l-2 border-accent pl-6 max-md:pt-10 sm:pl-10">
              <Tide name={slug} />
              <p className="max-w-lg text-xl leading-relaxed">{project.description}</p>
              {project.upstream && <a className="mt-5 inline-block underline underline-offset-4 hover:text-accent" href={`https://github.com/signalapp/${project.upstream}`}>{id ? "Proyek asal" : "Upstream"} · {project.upstream}</a>}
            </div>
          )}
        </div>
      </section>
      {slug === halimiSOC.slug && <ProductConsole locale={dict.locale} />}

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl space-y-16">
            {research.some(r => r.product === slug) && (
              <nav aria-label={dict.about.focusIndex} className="flex flex-wrap gap-4 text-sm">
                {research.filter(r => r.product === slug).map(r => (
                  <Link key={r.slug} className="underline underline-offset-4 hover:text-accent" href={localPath(dict.locale, "/research/" + r.slug)}>
                    {dict.focus.find(f => f.slug === r.slug)?.title}
                  </Link>
                ))}
              </nav>
            )}
            {project.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 80}>
                <article>
                  <h2 className="text-2xl font-bold tracking-tight text-ink">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="mt-5 text-base leading-8 text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}
            {slug === "atenechat-server" && (
              <section>
                <h2 className="text-xl font-bold">{id ? "Menjalankan server uji lokal" : "Running the local test server"}</h2>
                <p className="my-4 leading-7">{id
                  ? "Profil uji menggunakan konfigurasi dan kredensial contoh. Jalankan hanya di lingkungan terisolasi tanpa akses publik atau data pengguna."
                  : "The test profile uses sample configuration and credentials. Run it only in an isolated environment without public access or user data."}</p>
                <pre tabIndex={0} className="overflow-auto bg-surface p-4 text-sm leading-7"><code>{"./mvnw verify\n./mvnw integration-test -Ptest-server"}</code></pre>
              </section>
            )}
          </div>

          <Reveal delay={120}>
            <div className="mt-16 max-w-2xl border border-border bg-surface p-8">
              <h2 className="text-lg font-bold text-ink">{d.followTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{repo.language} · {id ? "Lisensi" : "License"} {repo.license}</p>
              {repo.history.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm">
                  {repo.history.map(r => (
                    <li key={r.tag_name}>
                      <a className="underline hover:text-accent" href={`${project.url}/releases/tag/${encodeURIComponent(r.tag_name)}`}>{r.tag_name}</a>
                      {" · "}<time dateTime={r.published_at}>{r.published_at.slice(0, 10)}</time>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold underline underline-offset-4">
                <a className="hover:text-accent" href={`${project.url}/${project.pipelinePath}`}>{soc ? d.pipeline : "README"}</a>
                {soc && <a className="hover:text-accent" href={`${project.url}#roadmap`}>{d.roadmap}</a>}
                {slug === "atenechat-server" && <a className="hover:text-accent" href={project.url + "/blob/main/TESTING.md"}>{id ? "Panduan pengujian" : "Testing guide"}</a>}
                <a className="hover:text-accent" href={project.url + "/releases"}>{id ? "Riwayat rilis" : "Release history"}</a>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center bg-ink px-6 text-sm font-semibold text-paper transition-colors hover:bg-accent"
                >
                  {project.urlLabel}
                </a>
                {project.noteSlug ? (
                  <Link
                    href={localPath(dict.locale, `/notes/${project.noteSlug}`)}
                    className="inline-flex min-h-11 items-center justify-center border border-border px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {d.readNote}
                  </Link>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
