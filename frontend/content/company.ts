import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { halimiSOC } from "./products";
import { site } from "./site";

export const sections = [
  "people", "open-source", "news", "timeline", "brand", "security", "privacy",
  "mission", "methodology", "collaboration", "press", "responsible-ai", "legal",
] as const;
export type Section = typeof sections[number];

type Entry = { heading: string; body: string; href?: string; link?: string };
type Page = { title: string; intro: string; entries: Entry[] };

const github = "https://github.com/halimiresearch";
const soc = halimiSOC.url;
const email = site.contact.email;

export function companyPages(locale: Locale): Record<Section, Page> {
  const t = (en: string, id: string) => locale === "id" ? id : en;
  const { about } = getDictionary(locale);
  return {
    mission: {
      title: t("Mission and principles", "Misi dan prinsip"),
      intro: about.mission,
      entries: [
        ...about.values.map(({ title, description }) => ({ heading: title, body: description })),
        { heading: t("Principles in practice", "Penerapan prinsip"), body: t(
          "A navigation issue that affected one language led us to test both versions at multiple screen widths. We published the measurements with instructions for repeating the test.",
          "Masalah navigasi yang muncul pada salah satu bahasa mendorong kami menguji kedua versi di beberapa lebar layar. Kami menerbitkan hasil pengukuran dan cara mengulanginya."),
          href: "/notes/tablet-navigation", link: t("Read the report", "Baca laporan") },
      ],
    },
    methodology: {
      title: t("Research methodology", "Metode riset"),
      intro: t("How we turn a question into a test someone else can repeat.", "Cara kami mengubah pertanyaan menjadi pengujian yang bisa diulang oleh orang lain."),
      entries: [
        { heading: t("Define the question", "Rumuskan pertanyaan"), body: t(
          "Start with an observable outcome. For HalimiSOC, we asked whether an engineer could trace an incident back to the individual events behind it.",
          "Mulai dengan hasil yang bisa diamati. Dalam pengembangan HalimiSOC, kami ingin tahu apakah seorang teknisi bisa menelusuri insiden hingga ke setiap kejadian yang mendasarinya."),
          href: "/research/cybersecurity", link: t("Inspect the case study", "Baca studi kasus") },
        { heading: t("Set up the comparison", "Siapkan pembanding"), body: t(
          "Record the environment and the inputs before changing a variable. In our navigation test we kept the browser and viewport height fixed, then varied the language and width.",
          "Catat lingkungan dan masukan sebelum mengubah variabel. Dalam uji navigasi, kami mempertahankan peramban dan tinggi layar yang sama, lalu mengubah bahasa serta lebar layar.") },
        { heading: t("Look for failures", "Cari penyebab kegagalan"), body: t(
          "Test cases where the system has incomplete information. For an AI agent, that includes requests it should pause to clarify and actions it should decline.",
          "Uji situasi saat informasi yang diterima sistem tidak lengkap. Pada agen AI, contohnya adalah permintaan yang perlu diklarifikasi dan tindakan yang harus ditolak."),
          href: "/notes/evaluating-ai-agents", link: t("Read our evaluation notes", "Baca catatan evaluasi") },
        { heading: t("Publish the limits", "Jelaskan batas hasil"), body: t(
          "Describe what was measured, what could change the outcome and how to reproduce it. A simulation can demonstrate a specific sequence of events. Assessing accuracy in production requires separate evidence.",
          "Jelaskan apa yang diukur, faktor yang dapat mengubah hasil, dan cara mengulang pengujian. Simulasi bisa menunjukkan urutan kejadian tertentu. Penilaian akurasi di lingkungan produksi memerlukan bukti tersendiri."),
          href: "/notes", link: t("Browse reports and notes", "Lihat laporan dan catatan") },
      ],
    },
    collaboration: {
      title: t("Collaboration and partnerships", "Kolaborasi dan kemitraan"),
      intro: t("We welcome proposals from engineers, research groups, universities and organizations.", "Kami menerima usulan dari praktisi teknologi, kelompok riset, universitas, dan organisasi."),
      entries: [
        { heading: t("Joint research", "Riset bersama"), body: t("Describe the question, the evidence already available and the result you want to publish. Include any constraints on data access or publication.", "Jelaskan pertanyaan, bukti yang sudah tersedia, dan hasil yang ingin diterbitkan. Sertakan batasan akses data atau publikasi."), href: "/methodology", link: t("Review our methods", "Pelajari metode kami") },
        { heading: t("Engineering work", "Pengembangan perangkat lunak"), body: t("Point us to a public repository or a small example that reproduces the issue. Tell us which platforms matter and how you would judge the fix.", "Sertakan repositori publik atau contoh singkat untuk mengulangi masalah. Sebutkan platform yang dituju dan cara menilai keberhasilan perbaikan."), href: "/open-source", link: t("Browse our repositories", "Lihat repositori kami") },
        { heading: t("Send a proposal", "Kirim usulan"), body: t("Include your name, team, proposed roles and timeline. Leave credentials and private datasets out of your first email.", "Sertakan nama, tim, pembagian peran, dan perkiraan waktu. Hindari menyertakan kredensial atau data privat dalam email awal."), href: "mailto:" + email + "?subject=" + t("Collaboration", "Kolaborasi"), link: email },
      ],
    },
    press: {
      title: t("Press and media", "Pers dan media"),
      intro: t("Halimi Research is an independent research and engineering studio in Indonesia working on software, AI, cybersecurity and digital infrastructure.", "Halimi Research adalah studio riset dan rekayasa independen di Indonesia yang berfokus pada perangkat lunak, AI, keamanan siber, dan infrastruktur digital."),
      entries: [
        { heading: t("Company profile", "Profil perusahaan"), body: t("A one-page overview of the studio, research areas, projects and contact details.", "Ringkasan satu halaman tentang studio, bidang riset, proyek, dan kontak kami."), href: "/reports/halimi-research-" + locale + ".pdf", link: t("Download profile (PDF)", "Unduh profil (PDF)") },
        { heading: t("Logo and attribution", "Logo dan atribusi"), body: t("Use Halimi Research in articles. The brand page includes the original fish mark and color references.", "Gunakan nama Halimi Research dalam pemberitaan. Halaman identitas visual menyediakan simbol ikan asli dan acuan warna."), href: "/brand", link: t("Get the logo", "Unduh logo") },
        { heading: t("Project updates", "Kabar proyek"), body: t("Check dates and follow the source links when covering project changes or research findings.", "Periksa tanggal dan tautan sumber saat meliput perubahan proyek atau hasil riset."), href: "/news", link: t("Read the news", "Baca kabar terbaru") },
        { heading: t("Interview requests", "Permintaan wawancara"), body: t("Include your publication, questions, deadline and time zone so we can assess the request.", "Cantumkan nama media, pertanyaan, tenggat, dan zona waktu agar kami bisa meninjau permintaan Anda."), href: "mailto:" + email + "?subject=" + t("Media%20inquiry", "Permintaan%20wawancara"), link: email },
      ],
    },
    "responsible-ai": {
      title: t("Responsible AI", "AI yang bertanggung jawab"),
      intro: t("How we evaluate AI assistance and keep decisions traceable in HalimiSOC.", "Cara kami mengevaluasi bantuan AI dan menjaga agar keputusan di HalimiSOC bisa ditelusuri."),
      entries: [
        { heading: t("Separate decisions from explanations", "Pisahkan keputusan dan penjelasan"), body: t("In HalimiSOC, rules determine detection and severity. An optional model can explain the evidence. An analyst can inspect the underlying events independently.", "Di HalimiSOC, aturan menentukan deteksi dan tingkat keparahan. Model opsional dapat menjelaskan bukti. Analis bisa memeriksa sendiri kejadian yang mendasarinya."), href: "/products/halimisoc", link: t("Follow the event pipeline", "Telusuri alur data") },
        { heading: t("Check claims against evidence", "Cocokkan klaim dengan bukti"), body: t("Compare the summary with the event timeline. Look for invented details, missing context and unsupported conclusions. When evidence is incomplete, flag the uncertainty for review.", "Bandingkan ringkasan dengan linimasa kejadian. Cari detail rekaan, konteks yang hilang, dan kesimpulan tanpa dasar. Tandai ketidakpastian untuk ditinjau ketika bukti belum lengkap."), href: "/research/artificial-intelligence", link: t("Read the research question", "Baca pertanyaan riset") },
        { heading: t("Report a concern", "Sampaikan masalah"), body: t("Send a redacted example with the expected and actual behavior. Use the private security channel for sensitive findings.", "Kirim contoh yang telah disamarkan beserta perilaku yang diharapkan dan hasil aktual. Gunakan jalur keamanan privat untuk temuan sensitif."), href: "/security", link: t("Reporting instructions", "Panduan pelaporan") },
      ],
    },
    legal: {
      title: t("Legal information", "Informasi legal"),
      intro: t("Public identity, project licenses and document requests for Halimi Research.", "Identitas publik, lisensi proyek, dan permintaan dokumen Halimi Research."),
      entries: [
        { heading: t("Studio identity", "Identitas studio"), body: t("Halimi Research is the public name of our independent research and engineering studio in Indonesia.", "Halimi Research merupakan nama publik studio riset dan rekayasa independen kami di Indonesia."), href: "/people", link: t("Meet the team", "Lihat tim") },
        { heading: t("Software licenses", "Lisensi perangkat lunak"), body: t("Each repository includes its own licensing terms and attribution. Consult the license for the version you plan to use.", "Setiap repositori memuat ketentuan lisensi dan atribusi masing-masing. Periksa lisensi versi yang akan Anda gunakan."), href: "/open-source", link: t("Find a repository", "Cari repositori") },
        { heading: t("Document requests", "Permintaan dokumen"), body: t("For procurement or partnership checks, email the name of your organization, the documents needed and their intended use.", "Untuk verifikasi pengadaan atau kemitraan, kirim nama organisasi, dokumen yang diperlukan, dan tujuan penggunaannya melalui email."), href: "mailto:" + email, link: email },
      ],
    },
    people: {
      title: t("People", "Tim"),
      intro: t("Halimi Research is an independent research and engineering studio in Indonesia.", "Halimi Research adalah studio riset dan rekayasa independen di Indonesia."),
      entries: [
        {
          heading: "Luthfi Halimi",
          body: t("Author of HalimiSOC. His work on the project covers the Go backend and the web console, including keyboard navigation and feedback for screen reader users.", "Penulis HalimiSOC. Kontribusinya mencakup backend Go dan konsol web, termasuk navigasi keyboard dan umpan balik bagi pengguna pembaca layar."),
          href: soc + "#author", link: t("HalimiSOC author credits", "Kredit penulis HalimiSOC"),
        },
        {
          heading: "Halimi Research",
          body: t("Our team publishes test reports and engineering notes under the studio name. Each report describes what we measured, the setup we used and the limits of the result.", "Tim kami menerbitkan laporan pengujian dan catatan teknis atas nama studio. Setiap laporan menjelaskan apa yang kami ukur, lingkungan pengujian, dan batasan hasilnya."),
          href: "/notes", link: t("Read our work", "Baca tulisan kami"),
        },
        {
          heading: t("Contributors", "Kontributor"),
          body: t("The project history records individual contributions to the console, data pipeline and documentation.", "Riwayat proyek mencatat kontribusi pada konsol, alur pemrosesan data, dan dokumentasi."),
          href: soc + "/commits/main/", link: t("Browse contributions", "Lihat kontribusi"),
        },
      ],
    },
    "open-source": {
      title: t("Open source", "Sumber terbuka"),
      intro: t("Source code, licenses and development history for projects in our GitHub organization.", "Kode sumber, lisensi, dan riwayat pengembangan proyek di organisasi GitHub kami."),
      entries: [
        { heading: "HalimiSOC", body: t("A Go service and web console for collecting infrastructure events and investigating related alerts.", "Layanan Go dan konsol web untuk mengumpulkan data infrastruktur dan menyelidiki peringatan terkait."), href: soc, link: "GitHub · MIT" },
        { heading: "AteneChat Android", body: t("The Android client for AteneChat, a private messaging project.", "Aplikasi Android untuk AteneChat, proyek perpesanan privat."), href: github + "/AteneChat-Android", link: "GitHub · AGPL-3.0" },
        { heading: "AteneChat Server", body: t("Server software for the AteneChat messaging clients.", "Perangkat lunak server untuk aplikasi perpesanan AteneChat."), href: github + "/AteneChat-Server", link: "GitHub · AGPL-3.0" },
        { heading: "libatenechat", body: t("The shared protocol library for AteneChat.", "Pustaka protokol bersama untuk AteneChat."), href: github + "/libatenechat", link: "GitHub · AGPL-3.0" },
      ],
    },
    news: {
      title: t("News", "Kabar"),
      intro: t("New publications and project updates from Halimi Research.", "Publikasi baru dan kabar proyek Halimi Research."),
      entries: [
        {
          heading: t("24 December 2026", "24 Desember 2026"),
          body: t("Our new report explains why our navigation extended beyond a tablet screen. It includes measurements in two languages and a browser check you can repeat.", "Laporan baru kami membahas penyebab navigasi melampaui layar tablet. Kami menyertakan pengukuran dalam dua bahasa dan cara mengulangi pengujian di peramban."),
          href: "/notes/tablet-navigation", link: t("Read the tablet report", "Baca laporan tablet"),
        },
        {
          heading: t("13 November 2026", "13 November 2026"),
          body: t("The HalimiSOC console gained clearer keyboard focus and screen reader announcements when an action fails.", "Konsol HalimiSOC kini menampilkan fokus keyboard yang lebih jelas dan mengumumkan kegagalan tindakan melalui pembaca layar."),
          href: soc + "/blob/main/CHANGELOG.md", link: t("Read the project changelog", "Baca riwayat perubahan"),
        },
      ],
    },
    timeline: {
      title: t("Timeline", "Linimasa"),
      intro: t("Selected milestones from our publication archive and project history.", "Beberapa tonggak dari arsip tulisan dan riwayat proyek kami."),
      entries: [
        { heading: t("December 2025", "Desember 2025"), body: t("We recorded how we prepare for infrastructure outages, from restore drills to actionable alerts.", "Kami mencatat persiapan menghadapi gangguan infrastruktur, dari simulasi pemulihan hingga penanganan peringatan."), href: "/notes/infrastructure-habits", link: t("Infrastructure habits", "Kebiasaan mengelola infrastruktur") },
        { heading: t("February 2026", "Februari 2026"), body: t("We described the monitoring problem that led us to HalimiSOC.", "Kami menjelaskan masalah pemantauan yang mendorong pengembangan HalimiSOC."), href: "/notes/why-we-are-building-halimisoc", link: t("The research question", "Pertanyaan riset") },
        { heading: t("October 2026", "Oktober 2026"), body: t("The history of the current HalimiSOC repository begins on 3 October.", "Riwayat repositori HalimiSOC saat ini dimulai pada 3 Oktober."), href: soc + "/commit/e1666f3f050153ab23c85c163010fbcb43644381", link: t("First commit", "Commit pertama") },
        { heading: t("December 2026", "Desember 2026"), body: t("The website gained separate English and Indonesian URLs and automated checks for both versions.", "Situs memperoleh URL Inggris dan Indonesia terpisah beserta pengujian otomatis untuk kedua versi."), href: github + "/official-website/commit/7f35ca073e2b466297833f9ad89a88040af4f1f7", link: t("Website changes", "Perubahan situs") },
      ],
    },
    brand: {
      title: t("Brand", "Identitas visual"),
      intro: t("Use the name Halimi Research in running text. Our wordmark joins the two words.", "Tulis Halimi Research sebagai dua kata dalam kalimat. Pada logo teks, keduanya menyatu."),
      entries: [
        { heading: t("Fish mark", "Simbol ikan"), body: t("Keep the original proportions and leave clear space around the fish. Use the red artwork on a white background.", "Pertahankan proporsi asli dan sisakan ruang kosong di sekeliling ikan. Gunakan simbol merah pada latar putih."), href: "/halimi-research.svg", link: t("Download SVG", "Unduh SVG") },
        { heading: t("Type and color", "Huruf dan warna"), body: t("The website uses Plus Jakarta Sans. Our light palette pairs ink #111111 and paper #FFFFFF with red #D42A20. On charcoal #141516 we use #FF786E for contrast.", "Situs menggunakan Plus Jakarta Sans. Tema terang memadukan tinta #111111, kertas #FFFFFF dan merah #D42A20. Di atas latar arang #141516, kami memakai #FF786E agar kontras tetap jelas.") },
      ],
    },
    security: {
      title: t("Report a security issue", "Laporkan masalah keamanan"),
      intro: t("Send a private report to our team. Leave sensitive details out of public issues and discussions.", "Kirim laporan secara privat kepada tim kami. Hindari membagikan informasi sensitif di forum publik."),
      entries: [
        { heading: t("Private contact", "Kontak privat"), body: t("Name the site or project, the affected page or version, what happened and the impact you observed. Remove credentials, personal information and customer data from evidence.", "Sebutkan situs atau proyek, halaman atau versi terdampak, kejadian, dan dampak yang Anda amati. Hapus kredensial, informasi pribadi dan data pelanggan dari bukti."), href: "mailto:" + email + "?subject=Security%20report", link: email },
        { heading: "HalimiSOC", body: t("For the security console, include the commit you tested and follow the project's disclosure process.", "Untuk konsol keamanan, sertakan commit yang diuji dan ikuti prosedur pelaporan proyek."), href: soc + "/blob/main/SECURITY.md", link: t("HalimiSOC security policy", "Kebijakan keamanan HalimiSOC") },
        { heading: "security.txt", body: t("Automated tools can read our contact information here.", "Alat otomatis dapat membaca informasi kontak melalui berkas ini."), href: "/.well-known/security.txt", link: t("Open security.txt", "Buka security.txt") },
      ],
    },
    privacy: {
      title: t("Website privacy", "Privasi situs"),
      intro: t("This notice covers the Halimi Research website. Other sites and products have their own data practices.", "Penjelasan ini berlaku untuk situs Halimi Research. Situs dan produk lain memiliki praktik pengelolaan data masing-masing."),
      entries: [
        { heading: t("Reading and searching", "Membaca dan mencari"), body: t("You can read articles without an account. Search and filtering run in your browser. The website code contains no advertising trackers or analytics scripts.", "Anda dapat membaca artikel tanpa akun. Pencarian dan filter berjalan di peramban. Kode situs ini tidak menyertakan pelacak iklan atau skrip analitik.") },
        { heading: t("Preferences", "Preferensi"), body: t("The language is part of the URL. When you select a theme, the browser saves it locally under hr-theme. Clear site data to remove this preference.", "Bahasa mengikuti URL. Saat memilih tema, peramban menyimpannya secara lokal dengan nama hr-theme. Hapus data situs untuk menghapus preferensi ini.") },
        { heading: t("Reading on this device", "Bacaan di perangkat ini"), body: t("Bookmarks, recent articles, reading positions and text size stay in local browser storage. Clear history in Research notes to remove recent articles and positions. Remove bookmarks separately or clear site data to reset everything.", "Penanda, riwayat artikel, posisi baca, dan ukuran teks tersimpan di peramban. Hapus riwayat di Catatan riset untuk menghapus daftar artikel terakhir dan posisi baca. Hapus penanda secara terpisah atau hapus data situs untuk mengatur ulang semuanya.") },
        { heading: t("Requests and logs", "Permintaan dan log"), body: t("Our hosting provider receives network requests and may keep access logs, including IP addresses. Our server error logger records the route template, error category and a diagnostic identifier when available.", "Penyedia hosting menerima permintaan jaringan dan dapat menyimpan log akses termasuk alamat IP. Pencatat galat server kami menyimpan pola rute, jenis galat, dan pengenal diagnostik bila tersedia.") },
        { heading: t("Email and questions", "Email dan pertanyaan"), body: t("Email links open your email app. If you send a message, we receive your address and its contents to respond. Contact us with questions or requests about your information.", "Tautan email membuka aplikasi email Anda. Jika pesan dikirim, kami menerima alamat dan isi pesan untuk menanggapi Anda. Hubungi kami untuk pertanyaan atau permintaan terkait informasi Anda."), href: "mailto:" + email, link: email },
      ],
    },
  };
}
