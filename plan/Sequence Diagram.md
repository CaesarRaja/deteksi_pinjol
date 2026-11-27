# **SEQUENCE DIAGRAM** 

## **Sequence Diagram UC-01: Verifikasi Identitas** 

Pengguna memverifikasi identitasnya dengan email atau nomor ponsel. Sistem mencocokkan data dengan Profil Pengguna. Bila data tidak cocok, Pengguna kembali memasukkan data. 



<!-- Start of picture text -->
i Memasukkan email atau nomor ponsel i<br>Mencocokkan data dengan data akun<br>‘e______Menampikan hasivertasi<br>gagal, Pengguna kembali ke langkah memasukkan H<br>| [data tidak cocok] Menampilkan pesan verifikasi<br><!-- End of picture text -->

## **4. Sequence Diagram UC-02: Mengisi Profil & Kebutuhan Pinjaman** 

Pengguna mengisi data keuangan, kebutuhan pinjaman, dan profil risiko. Sistem memvalidasi kelengkapan data (UC-10 yang di-include) sebelum menyimpannya ke Profil Pengguna. 



<!-- Start of picture text -->
i Membuka menu profil dan kebutuhan pinjaman i<br>L | Memvalidasi kelengkapan data (UC-10)<br>Menyimpan data profil<br>_.._Menampilkan konfirmasi profltersimpan.<br>i_ belum[data lb e ngkap,lum lengkap] Pengguna Menampilkan p kembali m ngisi e san datadata _ :<br><!-- End of picture text -->

**5. Sequence Diagram UC-03: Memverifikasi Legalitas Pinjol** Pengguna memeriksa apakah aplikasi pinjol berizin OJK. Sistem menjalankan UC-11, UC-12, dan UC-13 (include), serta UC-15 (extend) bila Pengguna memasukkan daftar izin aplikasi. 



<!-- Start of picture text -->
Pengguna Data Penyelenggara HasilRiwayatVerifikasi &<br>: Memasukkan nama H ' '<br>4 penyelenggara atau nama aplikasi ' '<br>' Mencari penyelenggara (UC-11)_ H<br>: Hasil pencarian :<br>: Mengambil data izin (UC-12) H<br>H e-------Dataizin :<br>: Mencocokkan nama dan nomor izin, lalu '<br>: menetapkan status legal atau ilegal (UC-12) :<br>: [ada daftar izin aplikasi] : :<br>} Memasukkan daftar izin yang : :<br>a diminta aplikasi ' '<br>L<br>:Mengambil izin yang H H<br>: diperbolehkan (UC-15) H '<br>: Daftar izin yang diperbolehkan | H<br>' [___] Menandai izin mencurigakan (UC-15) '<br>: [penyelenggara tidak ditemukan] Menetapkan H<br>: status tidak terdaftar atau ilegal :<br>: L | Menyusun status dan peringatan (UC-13) '<br>!  Menampilkan status legal atau H H<br>eee beserta peringatan (UC-13) ' '<br>H Menyimpan hasil verifikasi H<br>H Hasil verifikasi tersimpan |<br><!-- End of picture text -->

## **6. Sequence Diagram UC-04: Meminta Rekomendasi Pinjaman** 

Pengguna meminta daftar pinjaman legal yang sesuai dengan profilnya. Sistem menghitung dan mengurutkan alternatif (UC-14 yang di-include), menampilkan rekomendasi, lalu menyimpan riwayatnya. 



<!-- Start of picture text -->
: Hasil Verifikasi &<br>Profi Pengguna Data Penvetenagars Riwayat<br>: Memilih menu ' : : i<br>rekomendasi pinjaman : : :<br>: Mengambil profil : : H<br>: Pengguna : :<br>‘ Data profil ‘ ‘<br>H Mengambil daftar pinjaman legal dan kriteria (UC-14) H<br>: Daftar pinjaman legal dan kriteria :<br>: Memberi bobot kriteria, menghitung nilai akhir, i<br>: dan mengurutkan alternatif (UC-14) : :<br>: Menampilkan : : H<br>[yetomentast dan alasan : i :<br>: Menyimpan riwayat rekomendasi L<br>‘ ‘ Riwayattersimpan<br>: Cee tet elSena<br>1 [tidak ada pinjaman H : :<br>{ sesuai] Menampilkan H ‘ H<br>} pesan tidak ada : i H<br>u Tekomendasi : : :<br>[profil belum tersimpan] : : :<br>Mengarahkan Pengguna H H H<br>mengisi profil (UC-02) i : H<br><!-- End of picture text -->

## **7. Sequence Diagram UC-05: Melihat Edukasi Risiko Pinjol Ilegal** 

Pengguna memilih topik edukasi. Sistem mengambil materi topik tersebut dari Materi Edukasi, lalu menampilkannya kepada Pengguna. 



<!-- Start of picture text -->
Memilih topik edukasi<br>Mengambil materi topik terpilih<br><-------Hasilpengambilan materi<br>oo. -Menampilkan materi ee<br>penne nnn n= DOM ada :<br>[r= belum tersedia] Menampilkan pesan materi<br><!-- End of picture text -->

## **8. Sequence Diagram UC-06: Melihat Laporan Verifikasi & Rekomendasi** 

Pengguna memilih periode dan filter laporan. Sistem merekap hasil verifikasi dan hasil rekomendasi secara paralel, menyusun tabel dan grafik, lalu menghasilkan laporan PDF atau Excel. 



<!-- Start of picture text -->
Memilih periode dan filter laporan<br>Merekap hasil verifikasi<br>cone --- Rekap hasilverifikast<br>Merekap hasil rekomendasi<br>L | Menyusun tabel dan grafik<br>Memilih cetak atau ekspor<br>| e--------Menampilkan laporan<br>L | Menghasilkan laporan PDF atau Excel<br>eo--- = Laporan POF atau Excel |<br>[m=_------ ada dataPesan pad d a  perta t dak i ode ditemukan terpilih] Menampilkan ‘<br><!-- End of picture text -->

## **9. Sequence Diagram UC-07: Mengelola Data Penyelenggara** 

Penyelenggara Pinjol memasukkan data penyelenggara dan kriteria pinjaman. OJK menyediakan daftar resmi sebagai dasar validasi sebelum Sistem menyimpan data. 



<!-- Start of picture text -->
! Memasukkan data penyelenggara } H H<br>H dan kriteria pinjaman H H :<br>: Menyediakan daftarresmi :<br>H penyelenggara '<br>: Memvalidasi data dengan daftar resmi OJK :<br>H Menyimpan data yang valid H<br>t Data tersimpan<br>: Menampilkan konfirmasi : ‘<br>[data tidak sesuai daftar resmi] ' '<br>Menolak data dan menampilkan : '<br>alasan penolakan ' H<br><!-- End of picture text -->

## **10. Sequence Diagram UC-08: Memperbarui Kriteria & Bobot** 

OJK menyampaikan ketentuan kriteria dan bobot. Sistem memperbarui data bila ketentuan lengkap dan menolak pembaruan bila ketentuan tidak lengkap. 



<!-- Start of picture text -->
‘,  Menyampaikan ketentuan kriteria dan bobot |! :<br>: Memeriksa kelengkapan ketentuan H<br>H Memperbarui kriteria dan bobot :<br>: Pembaruan tersimpan<br>‘ Menampilkan konfirmasi pembaruan '<br>[ketentuan tidak lengkap] Menolak pembaruan dan :<br>meminta ketentuan dikirim ulang '<br><!-- End of picture text -->

## **11. Sequence Diagram UC-09: Menonaktifkan Penyelenggara Izin Dicabut** 

OJK menyampaikan info izin dicabut. Sistem mencari penyelenggara tersebut, lalu mengubah statusnya menjadi ilegal. 



<!-- Start of picture text -->
Menyampaikan info izin dicabut<br>Mencari penyelenggara yang dicabut<br>eo--------—Hasitpencarian<br>Mengubah status penyelenggara menjadi ileal<br>Menyimpan perubahan status<br>eannee ne Pomubahan tersimpan<br>[ee -[penyelenggaraRates Beaktid a kva, ditemukan]taal ace Menampilkanpemubanen ‘<br><!-- End of picture text -->

