export const halimiSOC = {
  name: "HalimiSOC",
  slug: "halimisoc",
  url: "https://github.com/halimiresearch/halimi-soc",
  noteSlug: "why-we-are-building-halimisoc",
  pipelinePath: "blob/main/docs/architecture/pipeline.md",
  en: {
    status: "In Development",
    tagline:
      "Security operations for teams without a security department.",
    description:
      "A security operations project that asks what honest infrastructure visibility looks like for small teams, without the price tag or the operational overhead of enterprise tooling.",
    features: [
      {
        title: "Right-sized visibility",
        description:
          "The smallest set of capabilities that keeps a small team aware of what matters in their infrastructure.",
      },
      {
        title: "Operable without specialists",
        description:
          "Designed to be run by engineers, not by a dedicated security operations team.",
      },
      {
        title: "Built in the open",
        description:
          "Technical decisions and progress are documented in the public repository as the work happens.",
      },
    ],
    urlLabel: "View repository",
    fieldValue: "Cybersecurity",
    typeValue: "Research project",
    sections: [
      {
        heading: "The problem",
        body: [
          "Security operations tooling is built for organizations with dedicated security teams, data pipeline budgets, and weeks of onboarding time. That assumption excludes most of the organizations that actually need monitoring: small engineering teams, research labs, and early-stage companies running real production workloads with a handful of people.",
          "These teams face the same threats as large enterprises. They just cannot afford the same tooling, in price or in operational overhead. The result is usually no visibility at all, or a pile of disconnected alerts that nobody reads.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "HalimiSOC starts from a research question, not a feature list: what is the smallest set of capabilities that gives a small team honest visibility into their infrastructure, without requiring a security specialist to operate it?",
          "Answering that means being deliberate about what to leave out. Every capability is evaluated against two criteria: does it reduce time-to-awareness for a small team, and can it be operated without specialized training?",
        ],
      },
      {
        heading: "How a log becomes an incident",
        body: [
          "A Go agent reads logs from sources such as nginx and sudo. The server converts each record into a common event format and validates it. Detection rules produce alerts. Correlation groups related alerts into an incident that an analyst can inspect in the web dashboard.",
          "The project roadmap lists event collection, correlation, the dashboard and rule editing as implemented. AI explanations and additional notification integrations remain planned. Detection and severity decisions stay with the rules.",
        ],
      },
    ],
  },
  id: {
    status: "Dalam Pengembangan",
    tagline: "Operasi keamanan untuk tim tanpa departemen keamanan.",
    description:
      "Proyek operasi keamanan yang menanyakan seperti apa visibilitas infrastruktur yang jujur bagi tim kecil, tanpa harga dan beban operasional alat enterprise.",
    features: [
      {
        title: "Visibilitas yang pas",
        description:
          "Kumpulan kemampuan terkecil yang membuat tim kecil tetap sadar akan hal penting di infrastruktur mereka.",
      },
      {
        title: "Bisa dioperasikan tanpa spesialis",
        description:
          "Dirancang untuk dijalankan oleh engineer, bukan oleh tim operasi keamanan khusus.",
      },
      {
        title: "Dibangun secara terbuka",
        description:
          "Keputusan teknis dan progres didokumentasikan di repositori publik seiring berjalannya pekerjaan.",
      },
    ],
    urlLabel: "Lihat repositori",
    fieldValue: "Keamanan Siber",
    typeValue: "Proyek riset",
    sections: [
      {
        heading: "Masalahnya",
        body: [
          "Perangkat operasi keamanan dibangun untuk organisasi dengan tim keamanan khusus, anggaran pipeline data, dan waktu onboarding berminggu-minggu. Asumsi itu menyingkirkan sebagian besar organisasi yang sebenarnya butuh pemantauan: tim engineering kecil, laboratorium riset, dan perusahaan rintisan yang menjalankan beban kerja produksi nyata dengan segelintir orang.",
          "Tim-tim ini menghadapi ancaman yang sama dengan perusahaan besar. Mereka hanya tidak mampu membeli perangkat yang sama, dari sisi harga maupun beban operasional. Hasilnya biasanya tidak ada visibilitas sama sekali, atau tumpukan notifikasi yang tidak terbaca.",
        ],
      },
      {
        heading: "Pendekatannya",
        body: [
          "HalimiSOC berawal dari pertanyaan riset, bukan daftar fitur: apa kumpulan kemampuan terkecil yang memberi tim kecil visibilitas jujur atas infrastruktur mereka, tanpa membutuhkan spesialis keamanan untuk mengoperasikannya?",
          "Menjawabnya berarti sengaja memilih apa yang ditinggalkan. Setiap kemampuan dievaluasi dengan dua kriteria: apakah ia mempercepat kesadaran situasional tim kecil, dan bisakah ia dioperasikan tanpa pelatihan khusus?",
        ],
      },
      {
        heading: "Dari log hingga insiden",
        body: [
          "Agen yang ditulis dalam Go membaca log dari sumber seperti nginx dan sudo. Server mengubah setiap entri ke format yang sama dan memvalidasinya. Aturan deteksi menghasilkan peringatan. Sistem kemudian mengelompokkan peringatan terkait menjadi satu insiden yang bisa diperiksa analis di dasbor web.",
          "Menurut catatan pengembangan proyek, pengumpulan data, korelasi, dasbor, dan penyuntingan aturan sudah tersedia. Penjelasan insiden dengan AI dan integrasi notifikasi tambahan masih direncanakan. Aturan tetap menentukan deteksi dan tingkat keparahan.",
        ],
      },
    ],
  },
};

export const products = [halimiSOC];
