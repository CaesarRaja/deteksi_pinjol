# PinjolLegal

Sistem rekomendasi pinjaman online legal berbasis Next.js 16 + MySQL. Aplikasi
memverifikasi legalitas penyelenggara, mengelola profil risiko pengguna, dan
memberi rekomendasi produk pinjaman legal berizin OJK dengan metode SAW.

## Prasyarat

- Node.js 20+ (proyek ini diuji dengan Node 26)
- MySQL 8 atau MariaDB 10.6+ yang sedang berjalan

## Setup

1. Salin konfigurasi database, lalu sesuaikan kredensial:

   ```bash
   cp .env.example .env.local
   ```

   Isi `DB_USER` / `DB_PASSWORD` sesuai instance MySQL Anda.

2. Buat database, tabel, dan data demo:

   ```bash
   npm run db:setup
   ```

   Perintah ini menjalankan `npm run db:schema` lalu `npm run db:seed`.
   Database yang dibuat mengikuti nilai `DB_NAME` (default `deteksi_pinjol`).

3. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) untuk landing page publik.
   Setelah masuk, dashboard tersedia di `/beranda` sesuai peran akun Anda.

## Akun demo

| Peran               | Email                     | Kata sandi         |
| ------------------- | ------------------------- | ------------------ |
| Pengguna            | `pengguna@demo.com`       | `Pengguna123`      |
| Pengguna baru       | `pengguna.baru@demo.com`  | `PenggunaBaru123`  |
| Penyelenggara       | `penyelenggara@demo.com`  | `Penyelenggara123` |
| OJK / Admin         | `ojk@demo.com`            | `Ojk123`           |

`pengguna@demo.com` sudah terverifikasi dan dilengkapi profil, riwayat
verifikasi, riwayat rekomendasi, serta riwayat laporan sehingga semua fitur
Pengguna bisa langsung diuji. Gunakan `pengguna.baru@demo.com` untuk menguji
alur **Verifikasi Identitas** (UC-01) dari awal.

## Peran & hak akses

- **Pengguna** — verifikasi identitas, profil & kebutuhan pinjaman, cek
  legalitas, rekomendasi, edukasi, dan laporan.
- **Penyelenggara** — hanya dapat melihat/mengubah penyelenggara dan produk
  miliknya sendiri. Status izin hanya dapat diubah oleh OJK.
- **OJK / Admin** — mengelola seluruh penyelenggara, produk, kriteria & bobot,
  mencabut/mengaktifkan izin, serta membaca audit log.

Data sesi disimpan di tabel `sesi` dengan token yang di-hash SHA-256 dan cookie
`httpOnly`. Kata sandi di-hash memakai bcrypt.

## Perintah berguna

```bash
npm run build       # build produksi
npm run lint        # ESLint
npm run db:schema   # buat/perbarui tabel
npm run db:seed     # isi ulang data demo (upsert)
npm run db:setup    # schema + seed
```

Skema lengkap ada di `db/schema.sql`, sedangkan data awal berada di
`db/seed-data.json` dan diisi oleh `scripts/seed.mjs`.
