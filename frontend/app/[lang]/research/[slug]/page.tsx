import Link from "next/link";
import { Breadcrumbs } from "@/components/json-ld";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { research } from "@/content/research";
import { routeDictionary } from "@/lib/dictionary";
import { localPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getNote } from "@/lib/notes";

type Props = PageProps<"/[lang]/research/[slug]">;
export const dynamicParams = false;

export function generateStaticParams() {
  return research.map(({ slug }) => ({ slug }));
}

async function area(params: Props["params"]) {
  const { lang, slug } = await params;
  const dict = routeDictionary(lang);
  const topic = research.find(item => item.slug === slug);
  if (!topic) notFound();
  const focus = dict.focus.find(item => item.slug === slug);
  if (!focus) notFound();
  return { dict, topic, focus };
}

export async function generateMetadata({ params }: Props) {
  const { dict, topic, focus } = await area(params);
  return pageMetadata(dict.locale, "/research/" + topic.slug, focus.title, focus.description);
}

export default async function Research({ params }: Props) {
  const { dict, focus, topic } = await area(params);
  const lang = dict.locale;
  const note = getNote(topic.note, lang);
  const product = dict.products.items.find(p => p.slug === topic.product);
  if (!note || !product) notFound();
  const [question, problem, method] = topic[lang];
  return (
    <>
    <Breadcrumbs locale={lang} parent="/about" label={dict.about.index} title={focus.title} path={"/research/" + topic.slug} />
    <article className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-10 lg:py-24">
      <SectionHeading as="h1" title={focus.title} index={dict.about.focusIndex} intro={focus.description} />
      <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{question}</h2>
          <p className="mt-6 leading-8">{problem}</p>
          <p className="mt-4 leading-8">{method}</p>
          {topic.slug === "cybersecurity" && (
            <section className="mt-10 border-l-2 border-accent pl-5">
              <h3 className="text-lg font-bold">{lang === "id" ? "Studi kasus HalimiSOC" : "HalimiSOC case study"}</h3>
              <p className="my-3 leading-7">{lang === "id"
                ? "Dalam simulasi yang dicatat pengembang, 10 kejadian memicu 5 aturan. HalimiSOC menggabungkan peringatan menjadi satu insiden kritis dengan 5 tahap. Hasil ini menunjukkan alur korelasi pada data sintetis. Akurasi pada trafik produksi belum diukur dalam simulasi ini."
                : "In the project’s documented simulation, 10 events triggered 5 rules. HalimiSOC grouped the alerts into one critical incident with 5 stages. This demonstrates correlation on synthetic data. The simulation did not measure accuracy on production traffic."}</p>
              <a className="underline underline-offset-4 hover:text-accent" href={product.url + "#status"}>{lang === "id" ? "Baca hasil simulasi" : "Read the simulation results"}</a>
            </section>
          )}
        </div>
        <aside className="flex flex-col gap-5 text-sm leading-6 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-accent">
          <h2 className="font-bold">{lang === "id" ? "Tulisan dan proyek" : "Reading and projects"}</h2>
          <Link href={localPath(lang, "/notes/" + topic.note)}>{note.title}</Link>
          <Link href={localPath(lang, "/products/" + product.slug)}>{product.name}</Link>
          <Link href={localPath(lang, "/about#focus")}>{dict.about.focusIndex}</Link>
        </aside>
      </div>
    </article>
    </>
  );
}
