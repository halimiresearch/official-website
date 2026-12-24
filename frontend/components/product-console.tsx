import Image from "next/image";
import { halimiSOC } from "@/content/products";
import type { Locale } from "@/lib/i18n";

export function RulesPreview({ locale }: { locale: Locale }) {
  return (
    <a href="/halimisoc/rules.png" className="group text-sm text-muted hover:text-accent">
      <Image unoptimized loading="eager" fetchPriority="high" width={1440} height={980} src="/halimisoc/rules.png"
        alt={locale === "id" ? "Aturan deteksi HalimiSOC" : "HalimiSOC detection rules"}
        className="mb-3 w-full border border-border group-hover:border-accent" />
      {locale === "id" ? "Aturan deteksi · Lihat ukuran penuh" : "Detection rules · View full size"}
    </a>
  );
}

export function ProductConsole({ locale }: { locale: Locale }) {
  const id = locale === "id";
  const steps = id
    ? ["Agen", "Normalisasi", "Validasi", "Deteksi", "Peringatan", "Korelasi", "Insiden"]
    : ["Agent", "Normalize", "Validate", "Detect", "Alert", "Correlate", "Incident"];
  const features = halimiSOC[locale].features;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <h2 className="text-2xl font-bold tracking-tight">{id ? "Konsol HalimiSOC" : "Inside the HalimiSOC console"}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        {id ? "Tangkapan layar dari instalasi lokal dengan basis data kosong. Pilih gambar untuk melihat ukuran penuh." :
          "Screenshots from a local installation with an empty database. Select a screen to see it at full size."}
      </p>
      <div className="mt-8 grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
        <a className="group text-sm text-muted hover:text-accent" href="/halimisoc/overview.png">
          <Image unoptimized width={1440} height={927} src="/halimisoc/overview.png"
            alt={id ? "Dasbor HalimiSOC" : "HalimiSOC dashboard"}
            className="mb-3 w-full border border-border group-hover:border-accent" />
          {id ? "Ringkasan sistem · Lihat ukuran penuh" : "System overview · View full size"}
        </a>
        <dl className="space-y-6">
          {features.map(feature => (
            <div key={feature.title}>
              <dt className="font-bold">{feature.title}</dt>
              <dd className="mt-2 leading-7 text-muted">{feature.description}</dd>
            </div>
          ))}
        </dl>
      </div>
      <h2 className="mt-16 text-2xl font-bold">{id ? "Alur data" : "Event pipeline"}</h2>
      <ol className="mt-6 flex flex-col gap-2 border-y border-border py-6 text-sm font-semibold lg:flex-row lg:items-center lg:justify-between">
        {steps.map((step, i) => (
          <li className="flex flex-col items-center gap-2 lg:flex-row lg:gap-5" key={step}>
            {i > 0 && <span aria-hidden="true" className="rotate-90 text-accent lg:rotate-0">→</span>}{step}
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">{id ? "Sudah tersedia" : "Implemented"}</h2>
          <p className="mt-3 leading-7 text-muted">{id ? "Agen mengumpulkan log. Analis dapat memeriksa bukti di dasbor, menelusuri aset dan riwayat audit, serta menyunting aturan dengan akses admin." : "Agents collect logs. Analysts can inspect evidence, assets and audit history in the dashboard. Administrators can edit rules."}</p>
        </div>
        <div>
          <h2 className="text-xl font-bold">{id ? "Dalam rencana" : "Planned"}</h2>
          <p className="mt-3 leading-7 text-muted">{id ? "Ringkasan insiden dengan AI dan integrasi notifikasi tambahan masih dalam rencana. Aturan menentukan tingkat keparahan." : "AI incident summaries and additional notification integrations are on the roadmap. Rules determine severity."}</p>
        </div>
      </div>
      <div className="mt-12 border-l-2 border-accent pl-6">
        <h2 className="text-xl font-bold">{id ? "Perubahan yang belum dirilis" : "Unreleased changes"}</h2>
        <p className="my-3 max-w-2xl leading-7 text-muted">{id ? "Riwayat proyek mencatat pencadangan terjadwal, perbaikan fokus keyboard dan pemberitahuan galat untuk pembaca layar." : "The project changelog records scheduled backups, clearer keyboard focus and screen reader announcements for action errors."}</p>
        <a className="font-semibold underline underline-offset-4 hover:text-accent" href={`${halimiSOC.url}/blob/main/CHANGELOG.md`}>{id ? "Baca riwayat perubahan" : "Read the changelog"}</a>
      </div>
    </section>
  );
}
