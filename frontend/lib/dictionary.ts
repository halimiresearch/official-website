import { site } from "@/content/site";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";

type NavChild = { label: string; href: string; description: string };
type NavGroup = { label: string; children: NavChild[] };

const enNav: NavGroup[] = site.nav;

const idNav: NavGroup[] = [
  {
    label: "Riset",
    children: [
      {
        label: "Sumber terbuka", href: "/open-source", description: "Repositori dan lisensi.",
      },
      {
        label: "Catatan Riset",
        href: "/notes",
        description: "Tulisan dari apa yang kami baca, uji, dan bangun.",
      },
      {
        label: "Area Fokus",
        href: "/about#focus",
        description: "Bidang-bidang yang kami tekuni.",
      },
    ],
  },
  {
    label: "Produk",
    children: [
      {
        label: "HalimiSOC",
        href: "/products/halimisoc",
        description: "Operasi keamanan untuk tim kecil.",
      },
      {
        label: "Semua produk",
        href: "/products",
        description: "Semua yang sedang kami bangun.",
      },
    ],
  },
  {
    label: "Karier",
    children: [
      {
        label: "Bekerja dengan kami",
        href: "/careers",
        description: "Cara bergabung atau berkolaborasi dengan tim.",
      },
    ],
  },
  {
    label: "Tentang HalimiResearch",
    children: [
      {
        label: "Tim", href: "/people", description: "Orang di balik proyek kami.",
      },
      {
        label: "Kabar", href: "/news", description: "Publikasi dan perkembangan proyek.",
      },
      {
        label: "Info Perusahaan",
        href: "/about",
        description: "Siapa kami, cara kami bekerja, dan apa yang kami yakini.",
      },
      {
        label: "Kontak",
        href: "/contact",
        description: "Mulai percakapan dengan kami.",
      },
    ],
  },
];

function localizedProducts(locale: Locale) {
  return site.products.items.map(({ en, id, ...product }) => ({
    ...product,
    ...(locale === "id" ? id : en),
  }));
}

const en = {
  locale: "en" as Locale,
  brand: {
    wordmark: site.brand.wordmark,
    homeAria: `${site.brand.wordmark}, home`,
    shortDescription: site.brand.shortDescription,
  },
  header: {
    nav: enNav,
    primaryAria: "Primary",
    mobileAria: "Mobile",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    languageAria: "Switch language",
  },
  footer: {
    products: "Products",
    research: "Research",
    company: "Company",
    researchNotes: "Research Notes",
    corporateInfo: "Corporate Info",
    careers: "Careers",
    contact: "Contact",
    home: "Home",
    rights: "Halimi Research. All rights reserved.",
    tagline: "Research and Innovation",
  },
  home: {
    headline: site.home.headline,
    description: site.home.description,
    primaryCta: site.home.primaryCta.label,
    secondaryCta: site.home.secondaryCta.label,
    scroll: "Scroll",
    aboutIndex: "About",
    aboutLink: "Corporate info",
    productsIndex: "Products",
    learnMore: "Learn more",
    notesIndex: "Research",
    notesTitle: "Research notes",
    notesIntro:
      "Short write-ups from what we are reading, testing, and building.",
    readNote: "Read note",
    readAllNotes: "Read all research notes",
  },
  about: {
    title: site.about.title,
    body: site.about.body,
    mission: site.about.mission,
    index: "About",
    storyIndex: "Our Story",
    storyTitle: "Why we exist",
    teamTitle: "Who builds HalimiSOC",
    team: "Halimi Research is an independent research and engineering studio based in Indonesia. Luthfi Halimi wrote HalimiSOC, our open source project for investigating infrastructure events.",
    teamSource: "Project credits",
    studioSource: "Studio profile",
    valuesIndex: "Values",
    valuesTitle: "What we believe",
    focusIndex: "Focus Areas",
    focusTitle: "What we explore",
    story: site.about.story,
    values: site.about.values,
  },
  products: {
    index: "Products",
    title: site.products.title,
    intro: site.products.intro,
    learnMore: "Learn more",
    items: localizedProducts("en"),
  },
  careers: {
    index: "Careers",
    title: site.careers.title,
    intro: site.careers.intro,
    body: site.careers.body,
    waysIndex: "Ways In",
    waysTitle: "How to get involved",
    lookingFor: site.careers.lookingFor,
    introduce: "Introduce yourself",
    readResearch: "Read our research first",
  },
  contact: {
    index: "Contact",
    title: site.contact.title,
    body: site.contact.body,
    expectationsTitle: "What to include in your message",
    expectations: site.contact.expectations,
    email: site.contact.email,
    profileAria: "Company profile",
    profile: site.profile,
  },
  notes: {
    index: "Notes",
    title: "Research notes",
    intro:
      "Test reports and engineering notes from our work on software, infrastructure and AI.",
    empty: "No notes published yet.",
    backToAll: "All research notes",
    eyebrow: "Research Note",
  },
  focus: site.focus,
  notFound: {
    title: "Page not found",
    body: "Check the address or browse our research notes to find the article you wanted.",
    home: "Back to home",
    notes: "Read research notes",
  },
  productDetail: {
    caseStudy: "Case Study",
    pipeline: "Read the event pipeline",
    roadmap: "Check the roadmap",
    followTitle: "Follow the work",
    followBody:
      "Technical details, architecture notes, and progress updates are published in the public repository.",
    readNote: "Read the research note",
    statusLabel: "Status",
    fieldLabel: "Field",
    typeLabel: "Type",
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  ...en,
  locale: "id",
  brand: {
    ...en.brand,
    homeAria: `${site.brand.wordmark}, beranda`,
    shortDescription:
      "Membangun teknologi yang praktis dan tangguh melalui riset dan rekayasa.",
  },
  header: {
    nav: idNav,
    primaryAria: "Utama",
    mobileAria: "Seluler",
    menu: "Menu",
    close: "Tutup",
    skip: "Lewati ke konten",
    languageAria: "Ganti bahasa",
  },
  footer: {
    products: "Produk",
    research: "Riset",
    company: "Perusahaan",
    researchNotes: "Catatan Riset",
    corporateInfo: "Info Perusahaan",
    careers: "Karier",
    contact: "Kontak",
    home: "Beranda",
    rights: "Halimi Research. Hak cipta dilindungi.",
    tagline: "Riset dan Inovasi",
  },
  home: {
    headline: "Membangun teknologi tangguh melalui riset.",
    description:
      "Halimi Research mengeksplorasi ide dan membangun teknologi di bidang perangkat lunak, kecerdasan buatan, keamanan siber, dan infrastruktur digital, dengan fokus pada sistem yang bermanfaat dan tangguh.",
    primaryCta: "Bicara dengan tim kami",
    secondaryCta: "Lihat produk kami",
    scroll: "Gulir",
    aboutIndex: "Tentang",
    aboutLink: "Info perusahaan",
    productsIndex: "Produk",
    learnMore: "Selengkapnya",
    notesIndex: "Riset",
    notesTitle: "Catatan riset",
    notesIntro:
      "Tulisan singkat dari apa yang sedang kami baca, uji, dan bangun.",
    readNote: "Baca catatan",
    readAllNotes: "Baca semua catatan riset",
  },
  about: {
    ...en.about,
    title: "Independen secara prinsip. Praktis secara desain.",
    body: "Halimi Research adalah perusahaan riset dan inovasi independen. Kami mempelajari bagaimana perangkat lunak, AI, keamanan, dan infrastruktur benar-benar berperilaku dalam praktik, lalu membangun sistem yang bermanfaat, aman, dan andal.",
    mission:
      "Misi kami adalah mengeksplorasi dan membangun teknologi yang bermanfaat, aman, dan dapat diandalkan.",
    index: "Tentang",
    storyIndex: "Cerita Kami",
    storyTitle: "Mengapa kami ada",
    teamTitle: "Siapa yang mengembangkan HalimiSOC?",
    team: "Halimi Research adalah studio riset dan rekayasa independen di Indonesia. Luthfi Halimi mengembangkan HalimiSOC, proyek sumber terbuka kami untuk menyelidiki kejadian di infrastruktur.",
    teamSource: "Kredit pengembang",
    studioSource: "Profil studio",
    valuesIndex: "Nilai",
    valuesTitle: "Apa yang kami yakini",
    focusIndex: "Area Fokus",
    focusTitle: "Apa yang kami eksplorasi",
    story: [
      "Halimi Research berawal dari satu pengamatan sederhana: banyak teknologi dikirim sebelum benar-benar dipahami. Sistem diluncurkan tanpa ada yang bertanya bagaimana ia bisa gagal, siapa yang terlewat, atau berapa biaya perawatannya lima tahun kemudian.",
      "Kami bekerja dengan cara berbeda. Setiap proyek berawal dari sebuah pertanyaan riset. Kami membaca, membuat prototipe, merusak sesuatu dengan sengaja, dan menuliskan apa yang kami pelajari. Baru setelah itu kami membangun versi yang dimaksudkan untuk bertahan lama.",
      "Kami kecil secara pilihan. Tetap independen memungkinkan kami memilih masalah yang layak dipecahkan, bukan sekadar proyek yang menghasilkan, dan memungkinkan kami mempublikasikan apa yang kami pelajari di sepanjang jalan.",
    ],
    values: [
      {
        title: "Rasa ingin tahu sebelum kode",
        description:
          "Kami tidak mulai membangun sebelum memahami masalahnya cukup baik untuk dijelaskan secara sederhana.",
      },
      {
        title: "Bukti di atas opini",
        description:
          "Keputusan lahir dari eksperimen, pengukuran, dan evaluasi, bukan dari siapa yang berdebat paling keras.",
      },
      {
        title: "Membangun untuk jangka panjang",
        description:
          "Kami mengutamakan kemudahan perawatan dan keandalan, karena sebagian besar umur sebuah sistem terjadi setelah hari peluncuran.",
      },
      {
        title: "Bagikan apa yang dipelajari",
        description:
          "Riset yang tersimpan di laci tidak membantu siapa pun. Kami mempublikasikan catatan, alat, dan repositori kapan pun kami bisa.",
      },
    ],
  },
  products: {
    index: "Produk",
    title: "Teknologi yang bisa diandalkan dunia",
    intro:
      "Setiap produk berawal dari pertanyaan riset dan hanya dirilis ketika terbukti bertahan dalam praktik. Tidak ada maket di sini.",
    learnMore: "Selengkapnya",
    items: localizedProducts("id"),
  },
  careers: {
    index: "Karier",
    title: "Bangun teknologi tangguh bersama kami",
    intro:
      "Halimi Research adalah tim kecil yang independen. Kami tidak sering merekrut, tetapi kami selalu tertarik pada orang yang peduli dengan rekayasa berbasis riset.",
    body: [
      "Saat ini kami tidak membuka posisi. Ketika ada, posisi tersebut akan diumumkan di halaman ini dan melalui kanal kami.",
      "Meski begitu, kolaborasi terbaik sering dimulai tanpa lowongan. Jika Anda bekerja di bidang perangkat lunak, AI, keamanan, atau infrastruktur dan catatan riset kami terasa relevan, kami ingin mendengar dari Anda.",
    ],
    waysIndex: "Jalur Masuk",
    waysTitle: "Cara terlibat",
    lookingFor: [
      {
        title: "Kolaborator riset",
        description:
          "Peneliti dan mahasiswa yang ingin mengeksplorasi pertanyaan bersama dan mempublikasikan hasilnya.",
      },
      {
        title: "Kontributor open-source",
        description:
          "Engineer yang ingin berkontribusi pada proyek seperti HalimiSOC melalui repositori publik.",
      },
      {
        title: "Calon anggota tim",
        description:
          "Orang yang ingin kami ingat ketika posisi dibuka. Ceritakan keahlian Anda.",
      },
    ],
    introduce: "Perkenalkan diri Anda",
    readResearch: "Baca riset kami dulu",
  },
  contact: {
    index: "Kontak",
    title: "Punya pertanyaan atau ide yang layak dieksplorasi?",
    body: "Kami berkolaborasi dengan engineer, peneliti, universitas, dan organisasi di bidang perangkat lunak, AI, keamanan, dan infrastruktur. Tulis kepada kami dan ceritakan apa yang sedang Anda kerjakan.",
    expectationsTitle: "Apa yang perlu disertakan dalam pesan Anda",
    expectations: [
      "Deskripsi singkat tentang apa yang sedang Anda kerjakan atau coba pecahkan.",
      "Tautan ke repositori, dokumen, atau prototipe yang relevan.",
      "Bentuk kolaborasi yang Anda bayangkan: riset, rekayasa, atau konsultasi.",
    ],
    email: site.contact.email,
    profileAria: "Profil perusahaan",
    profile: [
      ["Entitas", "Halimi Research"],
      ["Jenis", "Perusahaan riset dan inovasi"],
      ["Bidang", "Perangkat Lunak, AI, Keamanan, Infrastruktur"],
      ["Status", "Pekerjaan awal sedang berjalan"],
    ],
  },
  notes: {
    index: "Catatan",
    title: "Catatan riset",
    intro:
      "Laporan pengujian dan catatan teknis dari proyek perangkat lunak, infrastruktur, dan AI kami.",
    empty: "Belum ada catatan yang diterbitkan.",
    backToAll: "Semua catatan riset",
    eyebrow: "Catatan Riset",
  },
  focus: [
    {
      title: "Rekayasa Perangkat Lunak",
      description:
        "Aplikasi, developer tools, dan sistem perangkat lunak yang dibangun dengan perhatian pada kemudahan perawatan.",
    },
    {
      title: "Kecerdasan Buatan",
      description:
        "Sistem AI, agent, dan automasi yang diterapkan secara hati-hati dan dievaluasi sebelum dipercaya.",
    },
    {
      title: "Keamanan Siber",
      description:
        "Keamanan aplikasi, praktik secure-by-design, dan sistem yang tetap bertahan saat gagal.",
    },
    {
      title: "Infrastruktur Digital",
      description:
        "Dasar cloud, Linux, deployment, dan networking yang membuat layanan tetap berjalan.",
    },
  ],
  notFound: {
    title: "Halaman tidak ditemukan",
    body: "Periksa kembali alamatnya atau cari tulisan yang Anda tuju di catatan riset kami.",
    home: "Kembali ke beranda",
    notes: "Baca catatan riset",
  },
  productDetail: {
    caseStudy: "Studi Kasus",
    pipeline: "Baca alur pemrosesan log",
    roadmap: "Lihat rencana pengembangan",
    followTitle: "Ikuti perkembangannya",
    followBody:
      "Detail teknis, catatan arsitektur, dan pembaruan progres diterbitkan di repositori publik.",
    readNote: "Baca catatan risetnya",
    statusLabel: "Status",
    fieldLabel: "Bidang",
    typeLabel: "Jenis",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function routeDictionary(lang: string) {
  if (!isLocale(lang)) notFound();
  return getDictionary(lang);
}
