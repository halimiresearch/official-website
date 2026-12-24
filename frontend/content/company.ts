import type { Locale } from "@/lib/i18n";
import { halimiSOC } from "./products";
import { site } from "./site";

export const sections = ["people", "open-source", "news", "timeline", "brand", "security", "privacy"] as const;
export type Section = typeof sections[number];

type Entry = { heading: string; body: string; href?: string; link?: string };
type Page = { title: string; intro: string; entries: Entry[] };

const github = "https://github.com/halimiresearch";
const soc = halimiSOC.url;
const email = site.contact.email;

export function companyPages(locale: Locale): Record<Section, Page> {
  const t = (en: string, id: string) => locale === "id" ? id : en;
  return {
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
        { heading: t("Requests and logs", "Permintaan dan log"), body: t("Our hosting provider receives network requests and may keep access logs, including IP addresses. Our server error logger records the route template, error category and a diagnostic identifier when available.", "Penyedia hosting menerima permintaan jaringan dan dapat menyimpan log akses termasuk alamat IP. Pencatat galat server kami menyimpan pola rute, jenis galat, dan pengenal diagnostik bila tersedia.") },
        { heading: t("Email and questions", "Email dan pertanyaan"), body: t("Email links open your email app. If you send a message, we receive your address and its contents to respond. Contact us with questions or requests about your information.", "Tautan email membuka aplikasi email Anda. Jika pesan dikirim, kami menerima alamat dan isi pesan untuk menanggapi Anda. Hubungi kami untuk pertanyaan atau permintaan terkait informasi Anda."), href: "mailto:" + email, link: email },
      ],
    },
  };
}
