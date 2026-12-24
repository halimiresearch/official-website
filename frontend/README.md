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
bunx playwright install chromium
bun run start --hostname 127.0.0.1
```

Di terminal kedua, jalankan `bun run test:e2e` dari direktori yang sama. Untuk port lain gunakan `BASE_URL=http://127.0.0.1:3819 bun run test:e2e`. Gunakan server lokal dengan build yang baru selesai. Pengujian membuka setiap URL dalam sitemap, memeriksa metadata dan lebar halaman, mencoba kedua menu, menguji 404 serta membaca kontak tanpa JavaScript.

[Workflow Website](../.github/workflows/website.yml) menjalankan pemeriksaan ini pada pull request, push ke main, pemicu manual dan setiap Senin pukul 08.20 WIB. Audit mingguan memeriksa paket di bun.lock, termasuk jika tidak ada perubahan kode. Dependabot memeriksa versi GitHub Actions. Periksa tab Actions jika ada kegagalan, perbarui dependensi terkait beserta lockfile, lalu ulangi seluruh pemeriksaan. Workflow tidak melakukan deployment.

## Konten dan bahasa

- Halaman tim, sumber terbuka, kabar, linimasa, identitas visual, keamanan, dan privasi memakai data dua bahasa di `content/company.ts`. Perbarui kontak keamanan juga di `public/.well-known/security.txt`.
- Pencarian dan filter berjalan di peramban. Tema mengikuti sistem sampai pengunjung memilih tema lain. Pengaturan tersimpan di `hr-theme`.
- Gunakan subjudul `##` berupa teks biasa yang unik untuk daftar isi. Catatan teknis tidak memerlukan kolom jenis. Untuk laporan, tambahkan `kind: report` di kedua bahasa dan simpan PDF di `public/reports/<slug>-en.pdf` dan `public/reports/<slug>-id.pdf`. Cetak ulang dari halaman artikel dengan gaya cetak A4 saat isi berubah. Pastikan tautan PDF memakai domain publik. Gambar pratinjau tiap artikel dibuat otomatis saat build.

- Halaman berada di `app/[lang]`. URL publik Inggris tidak memakai awalan. Next.js memetakan rute Inggris ke `/en` secara internal. Gunakan `localPath` untuk tautan Indonesia. Untuk halaman baru, perbarui rewrite di `next.config.ts`, metadata, sitemap dan navigasi yang terkait.
- Identitas, tautan, dan domain kanonis ada di `content/site.ts`. Teks antarmuka dan terjemahan ada di `lib/dictionary.ts`. Pastikan bukti publik mendukung nama, atribusi dan status produk.
- Tambahkan produk di `content/products.ts`, daftarkan di `products`, dan gunakan slug unik. Lengkapi bagian en dan id, URL repositori, jalur dokumentasi, dan slug artikel terkait. Verifikasi tautan luar sebelum rilis.
- Buat pasangan `content/notes/slug.mdx` dan `content/notes/id/slug.mdx`. Gunakan huruf kecil, angka dan tanda hubung. Salin struktur [contoh artikel](content/notes/tablet-navigation.mdx). Isi title, description, date dalam tanda kutip dengan format YYYY-MM-DD, tags berupa array, dan isi artikel. Gunakan tanggal publikasi yang sama dan mulai subjudul dengan H2. MDX dapat mengeksekusi kode, jadi tinjau sumbernya sebelum build.
- Beranda menampilkan tiga artikel terbaru. Semua artikel masuk indeks dan sitemap. RSS berisi artikel Inggris. Gunakan `bun test` untuk memeriksa pasangan terjemahan sebelum build.

## Rilis dan pemulihan

Gunakan direktori kerja `frontend` dan runtime Node.js yang mendukung Next.js. Pasang dependensi lengkap, jalankan `bun run build`, lalu gunakan `bun run start` atau integrasi Next.js dari penyedia hosting. Pertahankan aturan rewrite, redirect dan header. Jangan menyalin HTML saja. Tidak ada kredensial aplikasi yang diperlukan untuk build ini.

Sebelum rilis, catat commit dan deployment terakhir yang sehat. Periksa HTTPS, pengalihan ke www, kedua bahasa, gambar sosial, RSS dan respons HTTP 404 pada preview. Setelah rilis, ulangi pemeriksaan pada domain publik. Jika terjadi regresi, aktifkan kembali deployment sehat sebelumnya melalui penyedia hosting atau bangun ulang commit tersebut dengan lockfile aslinya. Periksa kembali rute terdampak dan log.

## Pemantauan error

`instrumentation.ts` menulis satu objek JSON ke stderr saat Next.js melaporkan error permintaan server. Cari `website.request_error` di log runtime. Kelompokkan berdasarkan route, type dan digest bila tersedia. Bandingkan waktu kemunculan dengan rilis terakhir dan reproduksi pada build lokal. Logger ini tidak mencatat URL permintaan, header, cookie, isi pesan atau stack. Kebijakan log bawaan platform perlu diperiksa terpisah.

Untuk notifikasi operasional, hubungkan filter tersebut ke kanal privat yang disetujui di penyedia hosting. Repository ini tidak memasang layanan eksternal. Error browser diperiksa saat E2E dan tidak dikirim dari perangkat pengunjung.
