export const halimiSOC = {
  name: "HalimiSOC",
  slug: "halimisoc",
  language: "Go",
  upstream: "",
  license: "MIT",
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
        ],
      },
    ],
  },
};

function fork(name: string, slug: string, repo: string, language: string, upstream: string,
  en: [string, string, string, string, string], id: [string, string, string, string, string]) {
  function copy([typeValue, tagline, description, heading, guide]: typeof en, indonesia: boolean) {
    return {
      typeValue, tagline, description,
      status: indonesia ? "Fork riset" : "Research fork",
      fieldValue: indonesia ? "Komunikasi" : "Messaging",
      sections: [
        { heading: indonesia ? "Asal kode" : "Source project", body: [
          indonesia ? `Repositori ini merupakan fork dari ${upstream}. Fitur di bawah mengacu pada kode sumber proyek asal. Tautan unduhan Signal di README mengarah ke produk Signal.`
            : `This repository is a fork of ${upstream}. The features described here come from the upstream code. Signal download links in the README point to Signal’s own builds.`,
        ] },
        { heading, body: [guide] },
      ],
      urlLabel: indonesia ? "Lihat repositori" : "View repository",
    };
  }
  return {
    slug, name, language, license: "AGPL-3.0", upstream,
    url: "https://github.com/halimiresearch/" + repo, pipelinePath: "blob/main/README.md", noteSlug: "",
    en: copy(en, false), id: copy(id, true),
  };
}

export const products = [
  halimiSOC,
  fork("AteneChat", "atenechat", "AteneChat-Android", "Kotlin", "Signal-Android",
    ["Android client", "The Android client in our messaging research.", "The Kotlin app brings messages, attachments and calls together on Android.",
      "Tracing a conversation", "Start with the app module to see how a conversation is displayed. Follow the dependency declarations to identify the library version the client expects before testing a local build."],
    ["Klien Android", "Aplikasi Android untuk riset perpesanan kami.", "Aplikasi Kotlin ini menangani pesan, lampiran, dan panggilan di Android.",
      "Menelusuri percakapan", "Mulai dari modul app untuk melihat cara aplikasi menampilkan percakapan. Periksa deklarasi dependensi untuk mengetahui versi pustaka yang dibutuhkan sebelum mencoba build lokal."]),
  fork("AteneChat Server", "atenechat-server", "AteneChat-Server", "Java", "Signal-Server",
    ["Server", "The service behind message delivery.", "The Java service includes WebSocket resources and uses FoundationDB for storage.",
      "Preparing a test deployment", "Use the Java version in .java-version and install the FoundationDB client on the host. Run ./mvnw clean test from the repository root. Review TESTING.md for integration tests before starting an isolated instance. The README covers building and testing only. Production configuration still needs validation."],
    ["Server", "Layanan untuk pengiriman pesan.", "Layanan Java ini mencakup modul WebSocket dan menggunakan FoundationDB sebagai penyimpanan.",
      "Menyiapkan lingkungan uji", "Gunakan versi Java dalam .java-version dan pasang klien FoundationDB pada host. Jalankan ./mvnw clean test dari direktori utama. Ikuti TESTING.md untuk uji integrasi sebelum menjalankan instans terisolasi. README membahas build dan pengujian. Konfigurasi produksi masih perlu divalidasi."]),
  fork("libatenechat", "libatenechat", "libatenechat", "Rust", "libsignal",
    ["Library", "A shared Rust library for messaging clients.", "Bindings expose the Rust implementation to Java, Swift and Node.js applications.",
      "Testing the Android integration", "Use the Java/Android section of the README to build the library locally. Match the client’s dependency version, then follow the local build instructions to test it in the Android app. Upstream does not support use outside Signal."],
    ["Pustaka", "Pustaka Rust untuk berbagai klien perpesanan.", "Aplikasi Java, Swift, dan Node.js mengakses implementasi Rust melalui antarmuka masing-masing.",
      "Menguji integrasi Android", "Ikuti bagian Java/Android di README untuk membangun pustaka secara lokal. Cocokkan versi dependensi klien, lalu ikuti panduan pengujian build lokal di aplikasi Android. Pengembang proyek asal tidak menyediakan dukungan untuk penggunaan di luar Signal."]),
];
