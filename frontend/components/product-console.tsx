import { Preview } from "./preview";
import { halimiSOC } from "@/content/products";
import type { Locale } from "@/lib/i18n";

export function RulesPreview({ locale }: { locale: Locale }) {
  return (
    <Preview hero src="/halimisoc/rules.png" height={980} id={locale === "id"}
      title={locale === "id" ? "Aturan deteksi HalimiSOC" : "HalimiSOC detection rules"} />
  );
}

export function ProductConsole({ locale }: { locale: Locale }) {
  const id = locale === "id";
  const steps = id
    ? ["Agen", "Normalisasi", "Validasi", "Deteksi", "Peringatan", "Korelasi", "Insiden"]
    : ["Agent", "Normalize", "Validate", "Detect", "Alert", "Correlate", "Incident"];
  const features = halimiSOC[locale].features;
  const explanations = id ? [
    "Agen membaca log seperti nginx dan sudo, lalu menampung catatan saat jaringan terputus.",
    "Parser mengubah format log yang berbeda menjadi satu struktur kejadian.",
    "Server memeriksa identitas host, alamat IP, dan waktu sebelum menerima kejadian.",
    "Mesin aturan mencocokkan pola dan menghitung kejadian dalam rentang waktu tertentu.",
    "Peringatan menyimpan bukti dan tingkat keparahan yang ditentukan aturan.",
    "Sistem menghubungkan peringatan terkait berdasarkan entitas dan waktu.",
    "Analis meninjau urutan kejadian dan bukti di konsol.",
  ] : [
    "The agent reads logs such as nginx and sudo, buffering records during network outages.",
    "Parsers convert different log formats into a shared event structure.",
    "The server checks host identity, IP addresses and timestamps before accepting an event.",
    "Rules match patterns and count events within a time window.",
    "An alert records the evidence and the severity assigned by the rule.",
    "Correlation connects alerts by entity and time.",
    "An analyst reviews the sequence of events and the supporting evidence in the console.",
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <h2 className="text-2xl font-bold tracking-tight">{id ? "Konsol HalimiSOC" : "Inside the HalimiSOC console"}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        {id ? "Tangkapan layar dari instalasi lokal dengan basis data kosong. Pilih gambar untuk melihat ukuran penuh." :
          "Screenshots from a local installation with an empty database. Select a screen to see it at full size."}
      </p>
      <div className="mt-8 grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
        <Preview src="/halimisoc/overview.png" height={927} id={id} title={id ? "Dasbor HalimiSOC" : "HalimiSOC dashboard"} />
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
      <ol className="relative mt-6 flex flex-col border-y border-border py-4 text-sm lg:flex-row lg:justify-between lg:has-[details[open]]:pb-28">
        {steps.map((step, i) => (
          <li key={step}>
            <details name="pipeline" open={i === 0}>
              <summary className="flex min-h-11 items-center gap-3 font-semibold underline underline-offset-4 hover:text-accent in-open:text-accent">
                <span aria-hidden="true" className="text-accent">{String(i + 1).padStart(2, "0")}</span>{step}
                {i < steps.length - 1 && <span aria-hidden="true" className="hidden text-faint lg:inline">→</span>}
              </summary>
              <p className="max-w-2xl py-3 text-base leading-7 text-muted lg:absolute lg:top-16 lg:left-0">{explanations[i]}</p>
            </details>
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
          <p className="mt-3 leading-7 text-muted">{id ? "Dukungan syslog umum dan tindakan respons dengan persetujuan admin masih dalam rencana." : "General syslog support and response actions that require administrator approval remain on the roadmap."}</p>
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
