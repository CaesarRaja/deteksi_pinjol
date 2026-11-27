# PRD: Sistem Rekomendasi Pinjaman Online Legal

**Berdasarkan Profil Risiko dan Kemampuan Membayar Pengguna**

Penyusun: Caesar Raja Yusri (2924034) | Versi 1.0 | Status: Draft | Sumber: Use Case Diagram & Narrative, Activity Diagram, Sequence Diagram, Class Diagram, Desain Input & Output

## 1. Ringkasan Produk

Sistem Rekomendasi Pinjaman Online Legal adalah aplikasi web yang membantu masyarakat mengambil keputusan pinjaman secara aman. Sistem melakukan tiga hal utama: (1) memverifikasi apakah sebuah penyelenggara/aplikasi pinjol berizin OJK, (2) merekomendasikan produk pinjaman legal yang paling sesuai dengan profil risiko dan kemampuan bayar pengguna, dan (3) memberi edukasi serta laporan riwayat. Penyelenggara Pinjol dan OJK menyediakan dan menjaga data yang menjadi dasar semua keputusan sistem.

## 2. Latar Belakang dan Masalah

- Pengguna sulit membedakan pinjol legal dan ilegal, sehingga berisiko kehilangan data pribadi dan terjerat bunga/penagihan tidak wajar.
- Pengguna membandingkan bunga, biaya, tenor, dan plafon secara manual dan tidak mempertimbangkan kemampuan bayar sendiri.
- Data penyelenggara berizin dan ketentuan OJK berubah (izin dicabut, bobot kriteria diperbarui), sehingga data sistem harus mudah diperbarui.

## 3. Tujuan dan Indikator Keberhasilan

| Tujuan | Indikator (usulan) |
| --- | --- |
| Pengguna dapat memeriksa legalitas pinjol dengan cepat | Hasil verifikasi tampil kurang dari 3 detik; 100% hasil menyertakan status dan peringatan |
| Rekomendasi sesuai profil | Setiap rekomendasi memuat peringkat, nilai akhir, dan alasan; hanya produk dari penyelenggara berstatus Legal |
| Data selalu mutakhir | Status penyelenggara berubah menjadi Ilegal segera setelah info izin dicabut diproses (UC-09) |
| Pengguna terdidik | Materi edukasi dapat diakses per topik tanpa kendala |
| Riwayat dapat dilaporkan | Laporan dapat diekspor ke PDF dan Excel per periode |

## 4. Aktor dan Peran

| Aktor | Jenis | Peran dalam sistem |
| --- | --- | --- |
| Pengguna | Aktor utama | Verifikasi identitas, isi profil, cek legalitas, minta rekomendasi, baca edukasi, lihat laporan (UC-01 s.d. UC-06) |
| Penyelenggara Pinjol | Aktor utama sisi sistem | Mengelola data penyelenggara dan produk pinjaman (UC-07) |
| OJK | Aktor pendukung (penyedia data) | Menyediakan daftar resmi (validasi UC-07), memperbarui kriteria dan bobot (UC-08), menyampaikan izin dicabut (UC-09) |

Peran akses pada web: **Pengguna**, **Penyelenggara Pinjol**, dan **OJK/Admin**. Pembatasan menu mengikuti peran.

## 5. Ruang Lingkup

**Dalam lingkup:** manajemen pengguna dan profil; verifikasi legalitas pinjol (termasuk pemeriksaan izin aplikasi); rekomendasi berbobot; edukasi; laporan verifikasi dan rekomendasi (PDF/Excel); pengelolaan data penyelenggara, produk, kriteria dan bobot, serta penonaktifan izin dicabut.

**Di luar lingkup (versi 1.0, usulan):** pengajuan pinjaman langsung ke penyelenggara, pembayaran/pencairan dana, integrasi otomatis ke API resmi OJK (data dimasukkan oleh peran OJK), aplikasi mobile native.

## 6. Kebutuhan Fungsional

Setiap kebutuhan diberi ID (FR) dan mengacu ke use case sumber.

### 6.1 Manajemen Pengguna (UC-01, UC-02, UC-10)

**FR-01 Verifikasi Identitas (UC-01).** Pengguna memasukkan email atau nomor ponsel; sistem mencocokkan dengan data akun dan menampilkan hasil.

- Data cocok: status verifikasi menjadi Terverifikasi, fitur lain terbuka.
- Data tidak cocok: tampil pesan gagal, Pengguna kembali ke input.

**FR-02 Mengisi Profil dan Kebutuhan Pinjaman (UC-02).** Form: penghasilan per bulan, pengeluaran per bulan, jumlah pinjaman, tenor, dan profil risiko (Rendah/Sedang/Tinggi, dari pertanyaan profil risiko).

- Syarat awal: Pengguna sudah terverifikasi.
- Data disimpan ke Profil Pinjaman hanya setelah lolos FR-03; tampil konfirmasi profil tersimpan.

**FR-03 Validasi Kelengkapan Data (UC-10, include UC-02).** Semua isian wajib terisi; penghasilan, jumlah pinjaman, dan tenor berupa angka wajar. Bila gagal, tampil pesan data belum lengkap dan Pengguna kembali ke form.

### 6.2 Verifikasi Legalitas Pinjol (UC-03, UC-11, UC-12, UC-13, UC-15)

**FR-04 Memverifikasi Legalitas (UC-03).** Pengguna memasukkan nama penyelenggara atau aplikasi, dan opsional daftar izin yang diminta aplikasi. Alur: cari penyelenggara (FR-05), periksa status izin (FR-06), \[opsional\] periksa ciri aplikasi ilegal (FR-08), tampilkan status dan peringatan (FR-07), simpan hasil ke riwayat.

**FR-05 Mencari Penyelenggara (UC-11).** Pencarian nama di Data Penyelenggara. Bila tidak ditemukan, hasil kosong diteruskan dan status ditetapkan Tidak Terdaftar/Ilegal.

**FR-06 Memeriksa Status Izin (UC-12).** Cocokkan nama dan nomor izin. Status Legal bila cocok dan izin aktif; Ilegal bila tidak cocok atau izin dicabut.

**FR-07 Menampilkan Peringatan (UC-13).** Tampilkan status Legal/Ilegal/Tidak Terdaftar. Bila Ilegal, tambahkan peringatan agar Pengguna tidak memberikan data pribadi kepada aplikasi tersebut. Izin mencurigakan dari FR-08 ikut ditampilkan.

**FR-08 Memeriksa Ciri Aplikasi Ilegal (UC-15, extend UC-03).** Hanya berjalan bila daftar izin diisi. Bandingkan dengan daftar Izin Diperbolehkan; izin yang tidak ada di daftar ditandai sebagai Izin Mencurigakan. Bila semua diperbolehkan, tidak ada yang ditandai.

### 6.3 Rekomendasi Pinjaman (UC-04, UC-14)

**FR-09 Meminta Rekomendasi (UC-04).** Syarat: Pengguna terverifikasi dan profil tersimpan.

- Profil belum ada: arahkan ke FR-02.
- Tidak ada pinjaman legal yang sesuai: tampil pesan tidak ada rekomendasi.
- Berhasil: tampil daftar rekomendasi dengan peringkat, nilai akhir, dan alasan, lalu simpan riwayat rekomendasi.

**FR-10 Menghitung dan Mengurutkan Alternatif (UC-14, include UC-04).** Ambil produk dari penyelenggara berstatus Legal; ambil kriteria (bunga, biaya, tenor, plafon); beri bobot sesuai profil Pengguna; hitung nilai akhir tiap produk; urutkan menurun. Bila daftar produk legal kosong, kembalikan hasil kosong.

### 6.4 Edukasi dan Laporan (UC-05, UC-06)

**FR-11 Edukasi Risiko Pinjol Ilegal (UC-05).** Pengguna memilih topik; sistem menampilkan isi materi. Bila materi belum tersedia, tampil pesan materi belum ada.

**FR-12 Laporan Verifikasi dan Rekomendasi (UC-06).** Pengguna memilih periode awal/akhir, filter (Verifikasi/Rekomendasi/Semua), dan format (PDF/Excel). Sistem merekap hasil verifikasi dan rekomendasi secara paralel, menyusun tabel dan grafik, lalu mengekspor. Bila tidak ada data pada periode, tampil pesan data tidak ditemukan.

### 6.5 Pengelolaan Data Pinjaman Online (UC-07, UC-08, UC-09)

**FR-13 Mengelola Data Penyelenggara dan Produk (UC-07).** Penyelenggara Pinjol menambah/mengubah data penyelenggara (ID, nama, nomor izin OJK, status legal) dan produk pinjaman (nama, bunga, biaya, tenor maksimal, plafon). Sistem memvalidasi dengan daftar resmi OJK; data valid disimpan dan tampil konfirmasi, data tidak sesuai ditolak beserta alasan.

**FR-14 Memperbarui Kriteria dan Bobot (UC-08).** OJK mengirim ketentuan kriteria dan bobot. Sistem memeriksa kelengkapan; lengkap: perbarui dan konfirmasi, tidak lengkap: tolak dan minta dikirim ulang.

**FR-15 Menonaktifkan Penyelenggara Izin Dicabut (UC-09).** OJK menyampaikan info izin dicabut; sistem mencari penyelenggara dan mengubah status menjadi Ilegal lalu menyimpan. Bila tidak ditemukan, tampil pesan data tidak ada dan tidak ada perubahan.

## 7. Aturan Bisnis

1. Fitur Pengguna (UC-02 s.d. UC-06) hanya dapat dipakai setelah identitas terverifikasi.
2. Hanya produk dari penyelenggara berstatus Legal yang boleh masuk rekomendasi.
3. Penyelenggara yang tidak ditemukan diberi status Tidak Terdaftar/Ilegal.
4. Penyelenggara dengan izin dicabut wajib berstatus Ilegal dan otomatis keluar dari perhitungan rekomendasi.
5. Data penyelenggara hanya disimpan jika sesuai daftar resmi OJK.
6. Bobot kriteria mengikuti ketentuan OJK dan hanya diubah melalui UC-08.
7. Setiap verifikasi dan rekomendasi disimpan sebagai riwayat milik Pengguna.
8. Satu Pengguna memiliki paling banyak satu Profil Pinjaman; satu penyelenggara menawarkan satu atau lebih produk.

## 8. Model Data (dari Class Diagram)

Sebelas class menjadi dasar tabel database.

| Entitas | Atribut utama | Operasi/logika |
| --- | --- | --- |
| Pengguna | idPengguna, email, noPonsel, statusVerifikasi | cocokkanData(kontak) |
| ProfilPinjaman | penghasilan, pengeluaran, jumlahPinjaman, tenor, profilRisiko | validasiKelengkapan(), simpan() |
| RiwayatSistem (abstrak) | idRiwayat, tanggal | simpan() |
| HasilVerifikasi (turunan RiwayatSistem) | namaAplikasi, statusLegal, izinMencurigakan, peringatan | susunPeringatan() |
| HasilRekomendasi (turunan RiwayatSistem) | nilaiAkhir, peringkat, alasan | hitungNilaiAkhir(), urutkan() |
| PenyelenggaraPinjol | idPenyelenggara, namaPenyelenggara, nomorIzin, statusLegal | cari(nama), cekStatusIzin(), nonaktifkan(), simpan() |
| ProdukPinjaman | idProduk, namaProduk, bunga, biaya, tenor, plafon | ambilDaftarLegal() |
| Kriteria | idKriteria, namaKriteria, bobot | ambilKriteria(), perbarui(bobot) |
| IzinDiperbolehkan | idIzin, namaIzin | ambilDaftarIzin() |
| MateriEdukasi | idMateri, topik, isiMateri | ambilMateri(topik) |
| Laporan | idLaporan, periode, filter, format | rekap(), susunTabelGrafik(), ekspor() |

**Relasi:**

- Pengguna 1 memiliki 0..\* RiwayatSistem; Pengguna 1 memiliki 0..1 ProfilPinjaman (komposisi, profil ikut terhapus bila pengguna dihapus).
- RiwayatSistem adalah generalisasi dari HasilVerifikasi dan HasilRekomendasi (pewarisan).
- Laporan 1 merekap 0..\* RiwayatSistem (agregasi).
- HasilRekomendasi 0..\* merekomendasikan 1..\* ProdukPinjaman.
- ProdukPinjaman 1..\* dinilai oleh Kriteria 1..\* (many-to-many, tabel penghubung).
- PenyelenggaraPinjol 1 menawarkan 1..\* ProdukPinjaman (komposisi).
- HasilVerifikasi 0..\* memeriksa 0..1 PenyelenggaraPinjol; HasilVerifikasi 0..\* dibandingkan dengan 0..\* IzinDiperbolehkan (many-to-many).
- MateriEdukasi berdiri sendiri (tanpa relasi).

## 9. Spesifikasi Form Input

Notasi: 9(n) angka maks n digit, X(n) teks maks n karakter, Date tanggal DD/MM/YYYY, Dropdown pilihan tetap.

| Form | Field (tipe) | Use case |
| --- | --- | --- |
| Verifikasi Identitas | ID Pengguna 9(6); Email X(40); Nomor Ponsel X(13); Status Verifikasi (dropdown: Belum Terverifikasi/Terverifikasi) | UC-01 |
| Profil dan Kebutuhan Pinjaman | ID Pengguna 9(6); Penghasilan 9(9); Pengeluaran 9(9); Jumlah Pinjaman 9(9); Tenor 9(2); Profil Risiko (dropdown: Rendah/Sedang/Tinggi) | UC-02 |
| Pemeriksaan Legalitas | ID Riwayat 9(6); Tanggal Date; Nama Penyelenggara/Aplikasi X(40); Daftar Izin Diminta X(100, opsional). Otomatis: Izin Mencurigakan X(60), Status Legal X(15), Peringatan X(80) | UC-03 |
| Permintaan Rekomendasi | ID Riwayat 9(6); ID Pengguna 9(6); Tanggal Date; Jumlah Pinjaman 9(9); Tenor 9(2); Profil Risiko (dropdown) | UC-04 |
| Pemilihan Materi Edukasi | ID Materi 9(4); Topik X(40, dropdown); Isi Materi X(100, ditampilkan sistem) | UC-05 |
| Periode dan Filter Laporan | ID Laporan 9(6); Periode Awal Date; Periode Akhir Date; Filter (Verifikasi/Rekomendasi/Semua); Format (PDF/Excel) | UC-06 |
| Data Penyelenggara | ID Penyelenggara 9(5); Nama X(40); Nomor Izin OJK X(25); Status Legal (Legal/Ilegal) | UC-07, UC-09 |
| Data Produk Pinjaman | ID Produk 9(5); ID Penyelenggara 9(5, dropdown); Nama Produk X(40); Bunga 9(3); Biaya 9(7); Tenor Maks 9(2); Plafon 9(9) | UC-07 |
| Kriteria dan Bobot | ID Kriteria 9(3); Nama Kriteria X(30); Bobot 9(3) | UC-08 |

## 10. Spesifikasi Output (Laporan)

Setiap laporan memiliki bagian Judul (identitas dan periode), tabel Isi dengan baris berulang, dan bagian pengesahan tanda tangan di kanan bawah. Dapat diekspor ke PDF dan Excel.

| Laporan | Kolom |
| --- | --- |
| Hasil Verifikasi Legalitas Pinjol | No, ID Riwayat, Tanggal, Nama Aplikasi, Status Legal, Izin Mencurigakan, Peringatan |
| Hasil Rekomendasi Pinjaman | No, Tanggal, Nama Penyelenggara, Nama Produk, Peringkat, Nilai Akhir, Alasan |
| Daftar Penyelenggara Pinjol dan Status Izin | No, ID Penyelenggara, Nama, Nomor Izin OJK, Status Legal |
| Daftar Produk Pinjaman Legal | No, ID Produk, Nama Produk, Bunga (%), Biaya (Rp), Tenor (Bln), Plafon (Rp) |
| Kriteria dan Bobot Penilaian | No, ID Kriteria, Nama Kriteria, Bobot (%) |

## 11. Alur Utama Pengguna

1. Daftar/masuk, lalu verifikasi identitas (UC-01).
2. Isi profil dan kebutuhan pinjaman (UC-02, divalidasi UC-10).
3. Cek legalitas aplikasi pinjol yang diminati (UC-03) dan baca edukasi bila perlu (UC-05).
4. Minta rekomendasi (UC-04), lihat peringkat, nilai, dan alasan.
5. Lihat dan ekspor laporan riwayat (UC-06).

Alur Penyelenggara/OJK: input data penyelenggara dan produk (UC-07), perbarui bobot (UC-08), dan nonaktifkan izin dicabut (UC-09).

## 12. Struktur Halaman Web (Usulan)

- **Publik:** Beranda, Masuk/Verifikasi Identitas.
- **Pengguna:** Dashboard, Profil dan Kebutuhan Pinjaman, Cek Legalitas Pinjol, Rekomendasi Pinjaman, Edukasi, Laporan.
- **Penyelenggara Pinjol:** Kelola Penyelenggara, Kelola Produk Pinjaman.
- **OJK/Admin:** Kriteria dan Bobot, Izin Dicabut, Kelola Materi Edukasi dan Izin Diperbolehkan (usulan, lihat bagian 15).

## 13. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
| --- | --- |
| Keamanan | Autentikasi dan otorisasi berbasis peran; HTTPS; data keuangan dan kontak pribadi dienkripsi/dilindungi; validasi input sisi server |
| Privasi | Pengguna hanya melihat riwayat dan profilnya sendiri; kepatuhan prinsip perlindungan data pribadi |
| Kinerja | Verifikasi dan rekomendasi tampil kurang dari 3 detik pada data normal; ekspor laporan kurang dari 10 detik |
| Ketersediaan data | Data izin dan produk selalu terbaru; perubahan status penyelenggara langsung berlaku |
| Usabilitas | Responsif (desktop dan mobile browser); pesan error dan peringatan jelas dalam Bahasa Indonesia |
| Integritas | Transaksi simpan atomik; riwayat tidak dapat diubah oleh Pengguna |
| Auditabilitas | Perubahan data penyelenggara, kriteria, dan status izin tercatat (siapa dan kapan) |

## 14. Usulan Teknologi dan Rilis

*Catatan: bagian ini saran, bukan bagian dari dokumen sumber.*

- **Stack contoh:** Laravel (PHP) + MySQL, atau Next.js + PostgreSQL; library ekspor PDF/Excel (mis. DomPDF dan Laravel Excel) dan Chart.js untuk grafik.
- **Perhitungan rekomendasi:** metode penilaian berbobot (mis. SAW) dengan kriteria bunga, biaya, tenor, plafon; bunga dan biaya sebagai kriteria biaya (semakin kecil semakin baik), tenor dan plafon disesuaikan dengan kebutuhan serta kemampuan bayar (penghasilan dikurangi pengeluaran).

| Fase | Isi |
| --- | --- |
| MVP | UC-01, UC-02, UC-10, UC-03, UC-11, UC-12, UC-13, UC-07 (data dasar) |
| Rilis 2 | UC-04, UC-14, UC-08, UC-09, UC-15 |
| Rilis 3 | UC-05, UC-06 (laporan PDF/Excel dan grafik), laporan daftar penyelenggara, produk, dan kriteria |

## 15. Asumsi, Celah, dan Pertanyaan Terbuka

Hal berikut ditemukan saat menyatukan dokumen dan perlu diputuskan sebelum implementasi:

1. **Login/registrasi belum dimodelkan.** UC-01 hanya mencocokkan email/ponsel dengan akun yang ada. Perlu keputusan: cara membuat akun, password/OTP, dan sesi login. Peran Penyelenggara dan OJK juga butuh akun.
2. **Status Verifikasi.** Class Diagram bertipe Boolean, sedangkan form input memakai dropdown X(20). Usulan: Boolean di database, ditampilkan sebagai label, diisi otomatis oleh sistem (bukan dipilih Pengguna).
3. **ID manual pada form.** Form meminta ID Riwayat, ID Pengguna, dan ID Laporan diketik. Usulan: dibuat otomatis oleh sistem agar tidak salah atau duplikat.
4. **Bobot Kriteria.** Class memakai Decimal, form 9(3) (persen). Perlu aturan: total bobot semua kriteria harus 100%.
5. **Pengelola materi edukasi dan izin diperbolehkan.** Tidak ada use case untuk mengisi MateriEdukasi dan IzinDiperbolehkan. Usulan: ditambahkan fitur admin sederhana atau data awal (seed).
6. **Penyimpanan kriteria.** UC-08 menyebut kriteria disimpan di Data Penyelenggara, sedangkan Class Diagram memisahkan Kriteria. Usulan: ikuti Class Diagram (tabel terpisah).
7. **Rumus nilai akhir dan bobot sesuai profil** (UC-14 langkah 3) belum ditetapkan; perlu dipilih metode dan skala nilai akhir (form output memakai 9(3)).
8. **Sumber daftar resmi OJK.** Diasumsikan diinput manual oleh peran OJK; integrasi API/scraping masuk di luar lingkup versi 1.0.
9. **Tenor dan bunga pada produk.** Atribut Class `tenor` dipakai sebagai tenor maksimal produk; satuan bunga dalam persen.
10. **Penyimpanan hasil verifikasi untuk penyelenggara tidak ditemukan.** Relasi HasilVerifikasi ke Penyelenggara bernilai 0..1, jadi riwayat tetap tersimpan dengan referensi kosong dan nama aplikasi yang diketik.

## 16. Lampiran: Matriks Keterlacakan

| Use Case | Kebutuhan | Form Input | Laporan/Output | Class utama |
| --- | --- | --- | --- | --- |
| UC-01 | FR-01 | Verifikasi Identitas | Hasil verifikasi | Pengguna |
| UC-02, UC-10 | FR-02, FR-03 | Profil dan Kebutuhan | Konfirmasi profil | ProfilPinjaman |
| UC-03, 11, 12, 13, 15 | FR-04 s.d. FR-08 | Pemeriksaan Legalitas | Laporan Hasil Verifikasi | HasilVerifikasi, PenyelenggaraPinjol, IzinDiperbolehkan |
| UC-04, UC-14 | FR-09, FR-10 | Permintaan Rekomendasi | Laporan Hasil Rekomendasi | HasilRekomendasi, ProdukPinjaman, Kriteria |
| UC-05 | FR-11 | Pemilihan Materi | Tampilan materi | MateriEdukasi |
| UC-06 | FR-12 | Periode dan Filter | Semua laporan PDF/Excel | Laporan, RiwayatSistem |
| UC-07 | FR-13 | Data Penyelenggara dan Produk | Daftar Penyelenggara, Daftar Produk | PenyelenggaraPinjol, ProdukPinjaman |
| UC-08 | FR-14 | Kriteria dan Bobot | Laporan Kriteria dan Bobot | Kriteria |
| UC-09 | FR-15 | Data Penyelenggara (status) | Daftar Penyelenggara dan Status Izin | PenyelenggaraPinjol |
