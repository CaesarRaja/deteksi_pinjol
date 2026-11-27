# **ACTIVITY DIAGRAM** 

## **1. Activity Diagram UC-01: Verifikasi Identitas** 

Pengguna memverifikasi identitasnya dengan email atau nomor ponsel. Sistem mencocokkan data dengan Profil Pengguna; bila tidak cocok, Pengguna kembali memasukkan data. 



<!-- Start of picture text -->
ptm<br>Memasukkan email atau<br>nomor ponsel<br>Mencocokkan data<br>dengan Profil Pengguna<br>Data cocok? Menampilkanverifikasi gagalpesan<br>Menampilkan hasil<br>verifikasi kepada<br>Pengguna<br><!-- End of picture text -->

## **2. Activity Diagram UC-02: Mengisi Profil & Kebutuhan Pinjaman** 

Pengguna mengisi data keuangan, kebutuhan pinjaman, dan profil risiko. Sistem memvalidasi kelengkapan data (UC-10 yang di-include) sebelum menyimpannya. 



<!-- Start of picture text -->
Pm<br>Membuka menu profil dan<br>kebutuhan pinjaman<br>Mengisi penghasilan dan<br>pengeluaran<br>Mengisi jumiah pinjaman<br>dan tenor<br>Menjawab pertanyaan<br>profil risiko<br>Memvalidasi<br>kelengkapan data<br>(Uc-10)<br>Data Menampilkan pesan<br>engkap? data belum lengkap<br>Menyimpan data ke<br>Profil Pengguna<br>Menampilkan konfirmasi<br>profil tersimpan<br><!-- End of picture text -->

## **3. Activity Diagram UC-03: Memverifikasi Legalitas Pinjol** 

Pengguna memeriksa apakah aplikasi pinjol berizin OJK. Sistem menjalankan UC-11, UC-12, dan UC-13 (include), serta UC-15 (extend) bila Pengguna memasukkan daftar izin aplikasi. 



<!-- Start of picture text -->
Pm<br>Memasukkan nama<br>penyelenggara atau nama<br>aplikasi<br>Mencari penyelenggara<br>(uc-n)<br>Penyelenggara Menetapkan<br>terdaftar atau<br>ditemukan? status tidak<br>ilegal<br>Memeriksa status izin<br>(uc-12)<br>Daftar izin Memeriksa ciri<br>aplikasi aplikasi ilegal<br>dimasukkan? = (uc-15)<br>Menampilkan status<br>legal/ilegal dan<br>peringatan (UC-13)<br>Menyimpan hasil<br>verifikasi ke Hasil<br>Verifikasi & Riwayat<br><!-- End of picture text -->

## **4. Activity Diagram UC-04: Meminta Rekomendasi Pinjaman** 

Pengguna meminta daftar pinjaman legal yang sesuai dengan profilnya. Sistem menghitung dan mengurutkan alternatif (UC-14 yang di-include), menampilkan rekomendasi, lalu menyimpan riwayatnya. 



<!-- Start of picture text -->
Pengguna ptm<br>Memilin menu rekomendasi<br>pinjaman<br>Mengambil profil<br>Pengguna dari Profil<br>Pengguna<br>[tidak]<br>Profil sudah Mengarahkan<br>tersimpan? Pengguna ke UC-02<br>mengurutkanpinjamanMenghitung(UC-14) alternatifdan ©<br>‘Ada pinjaman Itidak} Menampilkan pesan<br>legal yang tidak ada<br>sesuai? rekomendasi<br>rekomendasikepadaMenampilkanPengguna dan alasan @©<br>Menyimpan riwayat<br>rekomendasi ke Hasil<br>Verifikasi & Riwayat<br><!-- End of picture text -->

## **5. Activity Diagram UC-05: Melihat Edukasi Risiko Pinjol Ilegal** 

Pengguna memilih topik edukasi, lalu sistem mengambil dan menampilkan materi yang dipilih. 



<!-- Start of picture text -->
Pengguna ptm<br>Memilih topik edukasi<br>Mengambil materi topik<br>terpilih dari Materi<br>Edukasi<br>Materi Menampilkan pesan<br>tersedia? materi belum ada<br>Menampilkan materi<br>kepada Pengguna<br>Membaca materi yang<br>dipilih<br><!-- End of picture text -->

## **6. Activity Diagram UC-06: Melihat Laporan Verifikasi & Rekomendasi** 

Pengguna memilih periode dan filter laporan. Sistem merekap hasil verifikasi dan hasil rekomendasi secara paralel (fork dan join), menyusun tabel dan grafik, lalu menghasilkan laporan PDF atau Excel. 



<!-- Start of picture text -->
Memilih periode dan<br>filter laporan<br>‘Adaperiodedata pada Menampilkandata tidakpesan<br>topene ditemukan<br>Merekap hasil Merekap hasil<br>verifikasi dari Hasil rekomendasi dari<br>Verifikasi & Riwayat Riwayat<br>Menyusun tabel dan<br>grafik<br>Memilh cetak|atau ekspor Menghasilkan laporan<br>PDF atau Excel<br><!-- End of picture text -->

## **7. Activity Diagram UC-07: Mengelola Data Penyelenggara** 

Penyelenggara Pinjol memasukkan data penyelenggara dan kriteria pinjaman. OJK menyediakan daftar resmi sebagai dasar validasi sebelum data disimpan. 



<!-- Start of picture text -->
Penyelenagara Pinot fm<br>Memasukkan data<br>Penyelenggara dan<br>kriteria pinjaman<br>Menyediakan daftar resmi<br>penyelenggara<br>Memwalidasi data<br>dengan daftar resmi<br>uk<br>Menolak data dan<br>databata  eentsesual menampilkan<br>alasan penolakan<br>Menyimpan data ke<br>Data Penyelenggara<br>Menampitkan<br>konfirmasi kepada<br>Penyelenggara Pinjol<br><!-- End of picture text -->

## **8. Activity Diagram UC-08: Memperbarui Kriteria & Bobot** 

OJK menyampaikan ketentuan kriteria dan bobot. Sistem memperbarui data bila ketentuan lengkap dan menolak bila tidak lengkap. 



<!-- Start of picture text -->
Menyampaikan ketentuan<br>kriteria dan bobot<br>Menolak pembaruan<br>Ketentuan dan meminta<br>lengkap? ketentuan dikirim<br>ulang<br>Memperbarui kriteria<br>dan bobot di Data<br>Penyelenggara<br>Menampilkan konfirmasi<br>pembaruan<br><!-- End of picture text -->

## **9. Activity Diagram UC-09: Menonaktifkan Penyelenggara Izin Dicabut** 

OJK menyampaikan info izin dicabut. Sistem mencari penyelenggara tersebut dan mengubah statusnya menjadi ilegal. 



<!-- Start of picture text -->
ptm<br>Menyampaikan info izin<br>dicabut<br>Mencari penyelenggara<br>yang izinnya dicabut<br>data tidak ada<br>Penyelenggara Menampilkan pesan<br>ditemukan? tanpa mengubah apa<br>pun<br>penyelenggaraMengubahilegal statusmenjadi ©<br>Menyimpan perubahan ke<br>Data Penyelenggara<br><!-- End of picture text -->

