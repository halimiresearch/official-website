export const research = [
  {
    slug: "software-engineering", note: "tablet-navigation", product: "atenechat",
    en: [
      "How do we catch layout failures that only appear in one language?",
      "A tablet menu fit in Indonesian at 820 pixels while English labels pushed it past the edge. The same breakpoint produced different results because the words took up different amounts of space.",
      "We measured the document after fonts loaded, switched to a compact menu below 1024 pixels and repeated the check across the sitemap. The test also opens the menu and follows a link to catch failures that width alone cannot reveal.",
    ],
    id: [
      "Bagaimana menemukan tata letak yang rusak hanya dalam satu bahasa?",
      "Pada layar 820 piksel, menu bahasa Indonesia muat. Teks Inggris yang lebih panjang membuat menu melewati tepi layar meski aturan tata letaknya sama.",
      "Kami mengukur lebar dokumen setelah font dimuat, memakai menu ringkas di bawah 1024 piksel, lalu mengulangi pengujian pada seluruh sitemap. Pengujian juga membuka menu dan mengikuti tautan agar masalah interaksi ikut terdeteksi.",
    ],
  },
  {
    slug: "artificial-intelligence", note: "evaluating-ai-agents", product: "halimisoc",
    en: [
      "Which decisions should stay outside an AI assistant?",
      "In HalimiSOC, an analyst needs to trace a severity rating back to the evidence. A generated explanation can change between runs, making it a poor basis for that decision.",
      "Rules assign severity. HalimiSOC provides an evidence summary and can use an optional AI provider to explain the incident. To evaluate the explanation, compare each sentence against recorded evidence and flag claims the event history cannot support.",
    ],
    id: [
      "Keputusan apa yang sebaiknya tetap di luar kendali asisten AI?",
      "Di HalimiSOC, analis perlu menelusuri tingkat keparahan hingga ke bukti. Penjelasan model bisa berubah pada setiap percobaan sehingga sulit dijadikan dasar keputusan.",
      "Aturan deteksi menentukan tingkat keparahan. HalimiSOC menyediakan ringkasan bukti dan dapat memakai layanan AI opsional untuk menjelaskan insiden. Untuk mengujinya, bandingkan setiap kalimat dengan riwayat kejadian dan tandai klaim tanpa bukti.",
    ],
  },
  {
    slug: "cybersecurity", note: "why-we-are-building-halimisoc", product: "halimisoc",
    en: [
      "When do separate alerts belong to the same incident?",
      "A single host can produce authentication, privilege and network events. Reading separate logs makes it difficult to reconstruct the order of events.",
      "HalimiSOC converts records to a common format before applying rules. Correlation connects alerts by entity so an analyst can inspect the sequence and review the evidence behind each alert.",
    ],
    id: [
      "Kapan beberapa peringatan termasuk dalam satu insiden?",
      "Satu host dapat menghasilkan catatan autentikasi, hak akses, dan jaringan. Urutan kejadian sulit ditelusuri ketika tiap log dibaca secara terpisah.",
      "HalimiSOC menyeragamkan format catatan sebelum menerapkan aturan. Korelasi menghubungkan peringatan berdasarkan entitas agar analis bisa meninjau urutan kejadian dan bukti setiap peringatan.",
    ],
  },
  {
    slug: "digital-infrastructure", note: "infrastructure-habits", product: "halimisoc",
    en: [
      "What happens to log records when a connection drops?",
      "An agent can lose its connection after the server accepts a record but before the acknowledgement arrives. Sending it again risks counting the same event twice.",
      "The HalimiSOC agent buffers records on disk within a fixed limit and retries with increasing delays. The server recognizes repeated submissions. This handles duplicates, while a long outage can still exhaust the local buffer.",
    ],
    id: [
      "Apa yang terjadi pada log saat koneksi putus?",
      "Koneksi agen bisa putus setelah server menerima catatan, sebelum konfirmasi tiba. Pengiriman ulang berisiko membuat kejadian yang sama terhitung dua kali.",
      "Agen HalimiSOC menampung catatan di disk dengan kapasitas terbatas dan mencoba lagi dengan jeda yang makin panjang. Server mengenali kiriman berulang. Gangguan berkepanjangan tetap dapat memenuhi ruang penyimpanan lokal.",
    ],
  },
];
