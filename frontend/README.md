# Halimi Research

Situs studio riset dan rekayasa Halimi Research. Next.js App Router menghasilkan halaman Inggris dan Indonesia dari TypeScript dan MDX. Pengunjung bisa membaca seluruh artikel tanpa akun.

## Pengembangan lokal

Gunakan Node.js 24 dan Bun 1.4.3. Jalankan semua perintah berikut dari direktori `frontend`. Build pertama perlu akses jaringan untuk mengambil Plus Jakarta Sans.

```sh
bun install --frozen-lockfile
bun run dev
```

Buka [beranda](http://localhost:3000) atau [versi Indonesia](http://localhost:3000/id). Hentikan server pengembangan sebelum menjalankan build produksi.

## Verifikasi

```sh
bun audit
bun run lint
bun run typecheck
bun test
bun run build
bunx playwright install chromium firefox webkit
bun run start --hostname 127.0.0.1
```

Di terminal kedua, jalankan `bun run test:e2e` dari direktori yang sama. Untuk port lain gunakan `BASE_URL=http://127.0.0.1:3819 bun run test:e2e`. Gunakan server lokal dengan build yang baru selesai. Pengujian membuka setiap URL dalam sitemap, memeriksa metadata dan lebar halaman, mencoba kedua menu, menguji 404 serta membaca kontak tanpa JavaScript.

[Workflow Website](../.github/workflows/website.yml) menjalankan pemeriksaan ini pada pull request, push ke main, pemicu manual dan setiap Senin pukul 08.20 WIB. Audit mingguan memeriksa paket di bun.lock, termasuk jika tidak ada perubahan kode. Dependabot memeriksa versi GitHub Actions. Periksa tab Actions jika ada kegagalan, perbarui dependensi terkait beserta lockfile, lalu ulangi seluruh pemeriksaan. Workflow tidak melakukan deployment.

### Pemeriksaan tambahan

- `bun run test:browsers` menjalankan alur utama di Chromium, Firefox, dan WebKit. Chromium juga membandingkan empat gambar di `e2e/snapshots`, mengukur INP sintetis saat mencari, dan menjalankan axe pada dua tema. Untuk perubahan desain yang disengaja jalankan `bunx playwright test --project chromium --grep visual --update-snapshots`, lalu tinjau gambar sebelum commit.
- `bun run test:performance` menjalankan Lighthouse 13.9.1 lewat bunx di beranda dan halaman HalimiSOC Indonesia. Batas proyek adalah performa minimal 80, SEO minimal 95, LCP maksimal 2.500 ms, CLS maksimal 0,1, dan transfer JavaScript maksimal 200 KiB per halaman. Hasil lokal tersimpan di `lighthouse-results`. Gunakan build produksi dan jalankan pengukuran terpisah dari tes lain agar tidak berebut CPU.
- `CHECK_EXTERNAL=1 bun run test:e2e` juga memeriksa tujuan HTTPS eksternal. HTTP 404 dan 410 menggagalkan tes. Pembatasan akses atau kegagalan jaringan dicatat sebagai peringatan. CI memeriksa tautan eksternal setiap Senin. Semua perintah mendukung `BASE_URL`.
- Untuk verifikasi properti URL di Google Search Console, isi `GOOGLE_SITE_VERIFICATION` dengan nilai content dari tag verifikasi Google sebelum build. Setelah deployment, selesaikan verifikasi properti dan kirim `https://www.halimiresearch.com/sitemap.xml`. Metrik lab lokal perlu dibandingkan dengan data lapangan saat tersedia.

## Konten dan bahasa

- Halaman perusahaan memakai data dua bahasa di `content/company.ts`. Halaman pers menautkan profil satu halaman di `public/reports/halimi-research-{id,en}.pdf`. Perbarui kedua PDF saat proyek atau kontak berubah. Perbarui kontak keamanan juga di `public/.well-known/security.txt`.
- Menu Bacaan saya di indeks catatan menampilkan penanda dan riwayat per bahasa. Data tetap di localStorage dengan awalan `hr-en-` atau `hr-id-`. Hapus riwayat juga menghapus posisi baca untuk bahasa aktif. Ukuran teks memakai `hr-font-size` lintas bahasa. Setiap artikel mendukung ekspor PDF lewat dialog cetak peramban.
- Pencarian dan filter berjalan di peramban. Tema mengikuti sistem sampai pengunjung memilih tema lain. Pengaturan tersimpan di `hr-theme`.
- Gunakan subjudul `##` berupa teks biasa yang unik untuk daftar isi. Catatan teknis tidak memerlukan kolom jenis. Untuk laporan, tambahkan `kind: report` di kedua bahasa dan simpan PDF di `public/reports/<slug>-en.pdf` dan `public/reports/<slug>-id.pdf`. Cetak ulang dari halaman artikel dengan gaya cetak A4 saat isi berubah. Pastikan tautan PDF memakai domain publik. Gambar pratinjau tiap artikel dibuat otomatis saat build.

- Halaman berada di `app/[lang]`. URL publik Inggris tidak memakai awalan. Next.js memetakan rute Inggris ke `/en` secara internal. Gunakan `localPath` untuk tautan Indonesia. Untuk halaman baru, perbarui rewrite di `next.config.ts`, metadata, sitemap dan navigasi yang terkait.
- Identitas, tautan, dan domain kanonis ada di `content/site.ts`. Teks antarmuka dan terjemahan ada di `lib/dictionary.ts`. Pastikan bukti publik mendukung nama, atribusi dan status produk.
- Tambahkan produk di `content/products.ts`, daftarkan di `products`, dan gunakan slug unik. Lengkapi bagian en dan id, URL repositori, jalur dokumentasi, dan slug artikel terkait. Verifikasi tautan luar sebelum rilis.
- Buat pasangan `content/notes/slug.mdx` dan `content/notes/id/slug.mdx`. Gunakan huruf kecil, angka dan tanda hubung. Salin struktur [contoh artikel](content/notes/tablet-navigation.mdx). Isi title, description, date dalam tanda kutip dengan format YYYY-MM-DD, tags berupa array, dan isi artikel. Gunakan tanggal publikasi yang sama dan mulai subjudul dengan H2. MDX dapat mengeksekusi kode, jadi tinjau sumbernya sebelum build.
- Beranda menampilkan tiga artikel terbaru. Semua artikel masuk indeks dan sitemap. RSS tersedia di `/rss.xml` dan `/id/rss.xml`. Gunakan `bun test` untuk memeriksa pasangan terjemahan sebelum build.
- Slug di `content/research.ts` harus sesuai dengan bidang riset di kedua kamus. Pencarian situs memakai judul, ringkasan dan kata kunci lokal. Buka dengan Ctrl+K atau Cmd+K.
- Build mengambil bahasa utama, lisensi, status arsip dan lima rilis terbaru dari API publik GitHub. Jika permintaan gagal, halaman memakai bahasa dan lisensi dari `content/products.ts` serta tautan riwayat rilis. Jalankan build ulang untuk memperbarui data.

## Rilis dan pemulihan

Gunakan direktori kerja `frontend` dan runtime Node.js yang mendukung Next.js. Pasang dependensi lengkap, jalankan `bun run build`, lalu gunakan `bun run start` atau integrasi Next.js dari penyedia hosting. Pertahankan aturan rewrite, redirect dan header. Jangan menyalin HTML saja. Tidak ada kredensial aplikasi yang diperlukan untuk build ini.

Sebelum rilis, catat commit dan deployment terakhir yang sehat. Periksa HTTPS, pengalihan ke www, kedua bahasa, gambar sosial, RSS dan respons HTTP 404 pada preview. Setelah rilis, ulangi pemeriksaan pada domain publik. Jika terjadi regresi, aktifkan kembali deployment sehat sebelumnya melalui penyedia hosting atau bangun ulang commit tersebut dengan lockfile aslinya. Periksa kembali rute terdampak dan log.

## Pemantauan error

`instrumentation.ts` menulis satu objek JSON ke stderr saat Next.js melaporkan error permintaan server. Cari `website.request_error` di log runtime. Kelompokkan berdasarkan route, type dan digest bila tersedia. Bandingkan waktu kemunculan dengan rilis terakhir dan reproduksi pada build lokal. Logger ini tidak mencatat URL permintaan, header, cookie, isi pesan atau stack. Kebijakan log bawaan platform perlu diperiksa terpisah.

Untuk notifikasi operasional, hubungkan filter tersebut ke kanal privat yang disetujui di penyedia hosting. Repository ini tidak memasang layanan eksternal. Error browser diperiksa saat E2E dan tidak dikirim dari perangkat pengunjung.
