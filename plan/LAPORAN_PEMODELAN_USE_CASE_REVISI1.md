# **LAPORAN PEMODELAN USE CASE** 

**(USE CASE DIAGRAM DAN USE CASE NARRATIVE)** 

# **PERANCANGAN SISTEM REKOMENDASI PINJAMAN ONLINE LEGAL** 

# **BERDASARKAN** 

# **PROFIL RISIKO DAN KEMAMPUAN MEMBAYAR PENGGUNA** 

_Diajukan untuk Memenuhi Salah Satu Tugas Terstruktur dalam Mata Kuliah_ 

_System Design and Analysis Method_ 



<!-- Start of picture text -->
SJECH M. DJAMIL DJAMBEK<br>BUKITTINGGL<br><!-- End of picture text -->

# **Dosen Pengampu :** 

# **SARWO DERTA, S.Kom, SS, M.Kom** 

**Disusun Oleh :** 

# **CAESAR RAJA YUSRI : 2924034** 

# **PROGRAM STUDI INFORMATIKA** 

# **FAKULTAS SAINS DAN TEKNOLOGI** 

**UNIVERSITAS ISLAM NEGERI SJECH M. DJAMIL DJAMBEK BUKITTINGGI** 

**TA.2026** 

# **1. Use Case Diagram** 

Use Case Diagram pada Sistem Rekomendasi Pinjaman Online Legal menggambarkan hubungan antara aktor dengan fungsi-fungsi yang tersedia di dalam sistem. Diagram ini terdiri atas tiga aktor yang sama dengan tiga entitas eksternal pada DFD, yaitu Pengguna, Penyelenggara Pinjol, dan OJK. Pengguna adalah aktor utama yang memulai sebagian besar interaksi dengan sistem dan diletakkan di sisi kiri. Penyelenggara Pinjol dan OJK diletakkan di sisi kanan karena keduanya berinteraksi dengan proses pengelolaan data pinjol. 

Relasi antar use case pada diagram mengikuti aturan berikut. Relasi «include» bersifat wajib, jadi use case yang di-include selalu dijalankan sebagai bagian dari use case induk, sehingga panahnya digambarkan dari use case yang di-include menuju use case induk. Relasi «extend» bersifat opsional, jadi use case perluasan hanya dijalankan bila kondisi tertentu terpenuhi, sehingga panahnya digambarkan dari use case induk menuju use case perluasan. 

Pada proses Manajemen Pengguna (1.0), Pengguna memverifikasi identitas dengan email atau nomor ponsel (UC-01), lalu mengisi profil dan kebutuhan pinjaman (UC-02). Pengisian profil wajib melewati validasi kelengkapan data (UC-10) sebelum data disimpan. Pada proses Verifikasi Legalitas Pinjol (2.0), Pengguna memeriksa legalitas aplikasi pinjol (UC-03). Use case ini wajib menjalankan pencarian penyelenggara (UC-11), pemeriksaan status izin (UC-12), dan penampilan peringatan (UC-13). Pemeriksaan ciri aplikasi ilegal (UC-15) bersifat opsional karena hanya dijalankan bila Pengguna memasukkan daftar izin yang diminta aplikasi, sehingga UC-15 memperluas UC-03. 

Pada proses Rekomendasi Pinjaman (3.0), Pengguna meminta rekomendasi pinjaman (UC-04). Sistem wajib menghitung dan mengurutkan alternatif pinjaman (UC-14) sebelum menampilkan rekomendasi dan menyimpan riwayatnya. 

Pada proses Pengelolaan Data Pinjaman Online (4.0), Penyelenggara Pinjol mengelola data penyelenggara (UC-07) dengan validasi terhadap daftar resmi OJK. OJK juga memperbarui kriteria dan bobot (UC-08) serta menonaktifkan penyelenggara yang izinnya dicabut (UC-09). Pada proses Laporan dan Edukasi (5.0), Pengguna melihat materi edukasi risiko pinjol ilegal (UC-05) dan melihat laporan verifikasi dan rekomendasi (UC-06). 

2 



<!-- Start of picture text -->
Sistem Rekomendasi Pinjaman Online Legal<br>uc-o1<br>Verifikasi Identitas<br>Pengg<br>Aktor Uta<br>uc-10<br>Mengiai Profi & gee WS) eSTSar<br>Kebutuhan Pinjaman<br>uc<br>Menoari Penyelenggars<br>encludger<br>Uc-03 sarsinchides * PeplyelenggaraPinjol<br>HELE —" ae Aktor Utama<br>enchaes ay<br>A uc-15<br>on<br>uc-13 Memeriksa Ciri Aplikasi<br>Menampilkan Peringatsn<br>uc.04 phnchades uc-14<br>Meminta Rekomendasi }< - - ~ -{Menghitung<br>Alternatif<br>Pinjaman & Mengurutfi<br>OJK<br>MelihatUC-05Edukasi Risiko Mengelolsuc.o7Data ‘Aldor Penyedia Data<br>Pinjol llegal Penyelenggara<br>Melihat LaporanUC-06Verifikasi Memperbaruiuc-08 Kriteria<br>& Rekomendasi & Bobot<br>uc-09<br>Menonaktifcan<br>Penyelenggara<br>Izin Dicabut<br><!-- End of picture text -->

# **2. Daftar Use Case** 

**<u>ID Use Use Case Aktor Sumber (DFD)</u>** 

3 

|**Case**||||
|---|---|---|---|
|UC-01|Verifikasi Identitas|Pengguna|1.1 (1.1.1 - 1.1.3)|
|UC-02|Mengisi Profil & Kebutuhan<br>Pinjaman|Pengguna|1.2 (1.2.1 - 1.2.3), 1.3,<br>1.4|
|UC-03|Memverifikasi Legalitas Pinjol|Pengguna|2.0 (2.1 - 2.5)|
|UC-04|Meminta Rekomendasi Pinjaman|Pengguna|3.0 (3.1 - 3.5)|
|UC-05|Melihat Edukasi Risiko Pinjol Ilegal|Pengguna|5.3 (5.3.1 - 5.3.3)|
|UC-06|Melihat Laporan Verifikasi &<br>Rekomendasi|Pengguna|5.1, 5.2, 5.4 (5.4.1 -<br>5.4.3)|
|UC-07|Mengelola Data Penyelenggara|Penyelenggara Pinjol (utama),<br>OJK (penyedia daftar resmi)|4.1 (4.1.1 - 4.1.3)|
|UC-08|Memperbarui Kriteria & Bobot|OJK|4.2|
|UC-09|Menonaktifkan Penyelenggara Izin<br>Dicabut|OJK|4.3 (4.3.1 - 4.3.3)|
|UC-10|Memvalidasi Kelengkapan Data|Tidak ada (pendukung)|1.3|
|UC-11|Mencari Penyelenggara|Tidak ada (pendukung)|2.1|
|UC-12|Memeriksa Status Izin|Tidak ada (pendukung)|2.2 (2.2.1 - 2.2.3)|
|UC-13|Menampilkan Peringatan|Tidak ada (pendukung)|2.4|
|UC-14|Menghitung & Mengurutkan<br>Alternatif|Tidak ada (pendukung)|3.1, 3.2 (3.2.1 - 3.2.3),<br>3.3|
|UC-15|Memeriksa Ciri Aplikasi Ilegal|Tidak ada (pendukung)|2.3 (2.3.1 - 2.3.3)|



UC-01 sampai UC-09 adalah use case utama yang dijalankan aktor. UC-10 sampai UC-15 adalah use case pendukung yang dipicu use case lain melalui relasi include atau extend. 

# **Relasi antar use case** 

|**Use Case Induk**|**Relasi**|**Use Case Terkait**|**Sifat**|**Alasan**|
|---|---|---|---|---|
|UC-03|«extend»|UC-15 Memeriksa|Opsional|Pemeriksaan ciri hanya dijalankan bila|
|Memverifikasi||Ciri Aplikasi Ilegal||Pengguna memasukkan daftar izin|
|Legalitas Pinjol||||yang diminta aplikasi.|
|UC-02 Mengisi|«include|UC-10 Memvalidasi|Wajib|Data profil wajib divalidasi sebelum|
|Profil &|»|Kelengkapan Data||disimpan (DFD 1.3).|
|Kebutuhan|||||
|Pinjaman|||||
|UC-03|«include|UC-11 Mencari|Wajib|Penyelenggara wajib dicari lebih dulu|
|Memverifikasi|»|Penyelenggara||(DFD 2.1).|
|Legalitas Pinjol|||||
|UC-03|«include|UC-12 Memeriksa|Wajib|Statusizinwajib ditetapkanpada setiap|



4 

|Memverifikasi|»|Status Izin||verifikasi (DFD 2.2).|
|---|---|---|---|---|
|Legalitas Pinjol|||||
|UC-03|«include|UC-13|Wajib|Hasil verifikasi wajib ditampilkan|
|Memverifikasi|»|Menampilkan||beserta peringatan (DFD 2.4).|
|Legalitas Pinjol||Peringatan|||
|UC-04 Meminta|«include|UC-14 Menghitung|Wajib|Rekomendasi wajib disusun dari|
|Rekomendasi|»|& Mengurutkan||alternatif yang sudah dinilai dan|
|Pinjaman||Alternatif||diurutkan (DFD 3.1 - 3.3).|



Pada relasi include (wajib), panah mengarah dari use case yang di-include ke use case induk. Pada relasi extend (opsional), panah mengarah dari use case induk ke use case perluasan. Kolom Use Case Induk pada tabel adalah use case dasar, sedangkan kolom Use Case Terkait adalah use case yang di-include atau yang memperluasnya. 

# **3. Use Case Narrative** 

Use case narrative disusun dalam dua bagian. Narasi aktor menjelaskan peran setiap aktor yang terlibat dengan sistem, sedangkan narasi use case menjelaskan deskripsi, kondisi awal, alur utama, alur alternatif, kondisi akhir, dan relasi dari setiap use case. Rujukan DFD pada tiap langkah menunjukkan sub-proses DFD yang menjadi sumbernya. 

# **3.1 Narasi Aktor** 

|**Aktor**|**Deskripsi**|
|---|---|
|Pengguna|Aktor utama (primary actor) yang memakai sistem untuk mengambil keputusan<br>pinjaman. Pengguna memverifikasi identitas dan mengisi profil serta kebutuhan<br>pinjaman, memeriksa legalitas aplikasi pinjol, meminta rekomendasi pinjaman,<br>membaca edukasi risiko pinjol ilegal, dan melihat laporan verifikasi dan<br>rekomendasi (UC-01 sampai UC-06).|
|Penyelenggara Pinjol|Aktor utama sisi sistem (primary system actor) dari pihak eksternal yang mengirim<br>data penyelenggara dan kriteria pinjaman ke sistem melalui use case Mengelola Data<br>Penyelenggara (UC-07).|
|OJK|Aktor pendukung dari pihak eksternal yang melayani kebutuhan data sistem<br>(external server actor). OJK menyediakan daftar resmi penyelenggara untuk validasi<br>pada UC-07, menyampaikan ketentuan kriteria dan bobot pada UC-08, dan<br>menyampaikan info izin dicabut pada UC-09.|



# **3.2 Narasi Use Case** 

|**Use Case**|**Deskripsi**|
|---|---|
|**UC-01**|**Deskripsi:**Pengguna memverifikasi identitasnya dengan email atau nomor ponsel|
|**Verifikasi**|sebelum memakai fitur sistem.|



5 

|**Identitas**|**Kondisi awal:**Pengguna memiliki email atau nomor ponsel yang aktif.<br>**Alur utama:**<br>1. Pengguna memasukkan email atau nomor ponsel. (DFD 1.1.1)<br>2. Sistem mencocokkan data yang dimasukkan dengan data akun pada Profil Pengguna.<br>(DFD 1.1.2)<br>3. Sistem menampilkan hasil verifikasi kepada Pengguna. (DFD 1.1.3)<br>**Alur alternatif:**<br>Pada langkah 2, jika data tidak cocok, sistem menampilkan pesan gagal dan Pengguna<br>kembali ke langkah 1.<br>**Kondisi akhir:**Identitas Pengguna terverifikasi dan akun siap dipakai.<br>**Relasi:**Tidak ada relasi dengan use case lain.|
|---|---|
|**UC-02**<br>**Mengisi Profil &**<br>**Kebutuhan**<br>**Pinjaman**|**Deskripsi:**Pengguna mengisi data keuangan, kebutuhan pinjaman, dan profil risiko.<br>Sistem memakai data ini untuk menghitung rekomendasi.<br>**Kondisi awal:**Pengguna sudah lolos UC-01.<br>**Alur utama:**<br>1. Pengguna membuka menu profil dan kebutuhan pinjaman. (DFD 1.2)<br>2. Pengguna mengisi penghasilan dan pengeluaran. (DFD 1.2.1)<br>3. Pengguna mengisi jumlah pinjaman dan tenor. (DFD 1.2.2)<br>4. Pengguna menjawab pertanyaan profil risiko. (DFD 1.2.3)<br>5. Sistem memvalidasi kelengkapan data (UC-10). (DFD 1.3)<br>6. Sistem menyimpan data ke Profil Pengguna. (DFD 1.4)<br>7. Sistem menampilkan konfirmasi bahwa profil tersimpan. (DFD 1.4)<br>**Alur alternatif:**<br>Pada langkah 5, jika data belum lengkap, sistem menampilkan pesan dan Pengguna<br>kembali ke langkah 2.<br>**Kondisi akhir:**Profil dan kebutuhan pinjaman Pengguna tersimpan di Profil Pengguna.<br>**Relasi:**Meng-include UC-10 (wajib).|
|**UC-03**<br>**Memverifikasi**<br>**Legalitas Pinjol**|**Deskripsi:**Pengguna memeriksa apakah aplikasi pinjol berizin OJK. Sistem memberi<br>status legal atau ilegal beserta peringatan.<br>**Kondisi awal:**Pengguna sudah lolos UC-01 dan Data Penyelenggara memuat data izin.<br>**Alur utama:**<br>1. Pengguna memasukkan nama penyelenggara atau nama aplikasi. (DFD 2.1)<br>2. Sistem mencari penyelenggara (UC-11). (DFD 2.1)<br>3. Sistem memeriksa status izin penyelenggara (UC-12). (DFD 2.2)<br>4. Sistem menampilkan status legal atau ilegal beserta peringatan (UC-13). (DFD 2.4)<br>5. Sistem menyimpan hasil verifikasi ke Hasil Verifikasi & Riwayat. (DFD 2.5)<br>**Alur alternatif:**<br>Setelah langkah3, jikaPenggunamemasukkandaftar izinyang diminta aplikasi, sistem|



6 

||menjalankan UC-15 (perluasan) dan hasilnya ikut ditampilkan pada langkah 4.<br>Pada langkah 2, jika penyelenggara tidak ditemukan, sistem menetapkan status tidak<br>terdaftar atau ilegal.<br>**Kondisi akhir:**Status legal atau ilegal tampil dan hasil verifikasi tersimpan.<br>**Relasi:**Meng-include UC-11, UC-12, dan UC-13 (wajib). Diperluas (extend) oleh<br>UC-15 (opsional).|
|---|---|
|**UC-04**<br>**Meminta**<br>**Rekomendasi**<br>**Pinjaman**|**Deskripsi:**Pengguna meminta daftar pinjaman legal yang paling sesuai dengan profil<br>dan kebutuhannya.<br>**Kondisi awal:**Pengguna sudah lolos UC-01 dan profilnya tersimpan melalui UC-02.<br>**Alur utama:**<br>1. Pengguna memilih menu rekomendasi pinjaman. (DFD 3.0)<br>2. Sistem mengambil profil Pengguna dari Profil Pengguna. (DFD 3.2)<br>3. Sistem menghitung dan mengurutkan alternatif pinjaman (UC-14). (DFD 3.1 - 3.3)<br>4. Sistem menampilkan rekomendasi dan alasan kepada Pengguna. (DFD 3.4)<br>5. Sistem menyimpan riwayat rekomendasi ke Hasil Verifikasi & Riwayat. (DFD 3.5)<br>**Alur alternatif:**<br>Pada langkah 2, jika profil belum tersimpan, sistem mengarahkan Pengguna ke UC-02.<br>Pada langkah 3, jika tidak ada pinjaman legal yang sesuai, sistem menampilkan pesan<br>bahwa tidak ada rekomendasi.<br>**Kondisi akhir:**Rekomendasi dan alasan tampil, lalu riwayat rekomendasi tersimpan.<br>**Relasi:**Meng-include UC-14 (wajib).|
|**UC-05**<br>**Melihat Edukasi**<br>**Risiko Pinjol**<br>**Ilegal**|**Deskripsi:**Pengguna membaca materi tentang risiko pinjol ilegal.<br>**Kondisi awal:**Materi edukasi tersedia di Materi Edukasi.<br>**Alur utama:**<br>1. Pengguna memilih topik edukasi. (DFD 5.3.1)<br>2. Sistem mengambil materi topik terpilih dari Materi Edukasi. (DFD 5.3.2)<br>3. Sistem menampilkan materi kepada Pengguna. (DFD 5.3.3)<br>**Alur alternatif:**<br>Pada langkah 2, jika materi topik belum tersedia, sistem menampilkan pesan materi<br>belum ada.<br>**Kondisi akhir:**Pengguna membaca materi yang dipilih.<br>**Relasi:**Tidak ada relasi dengan use case lain.|
|**UC-06**<br>**Melihat Laporan**|**Deskripsi:**Pengguna melihat rekap hasil verifikasi dan rekomendasi pada periode<br>tertentu, lalu mencetak atau mengekspor laporan.|
|**Verifikasi &**<br>**Rekomendasi**|**Kondisi awal:**Riwayat verifikasi atau rekomendasi sudah ada.<br>**Alur utama:**<br>1. Pengguna memilih periode dan filter laporan. (DFD 5.4.1)<br>2. Sistem merekap hasil verifikasi dari Hasil Verifikasi & Riwayat. (DFD 5.1)|



7 

||3. Sistem merekap hasil rekomendasi dari Hasil Verifikasi & Riwayat. (DFD 5.2)<br>4. Sistem menyusun tabel dan grafik. (DFD 5.4.2)<br>5. Pengguna memilih cetak atau ekspor, lalu sistem menghasilkan laporan PDF atau<br>Excel. (DFD 5.4.3)<br>**Alur alternatif:**<br>Pada langkah 2, jika tidak ada data pada periode terpilih, sistem menampilkan pesan<br>data tidak ditemukan.<br>**Kondisi akhir:**Laporan tampil dan dapat dicetak atau diekspor ke PDF atau Excel.<br>**Relasi:**Tidak ada relasi dengan use case lain.|
|---|---|
|**UC-07**<br>**Mengelola Data**<br>**Penyelenggara**|**Deskripsi:**Penyelenggara Pinjol menambah atau mengubah data penyelenggara beserta<br>kriteria pinjamannya. Sistem memvalidasi data dengan daftar resmi OJK sebelum<br>menyimpan.<br>**Kondisi awal:**Penyelenggara Pinjol terdaftar pada daftar resmi OJK.<br>**Alur utama:**<br>1. Penyelenggara Pinjol memasukkan data penyelenggara dan kriteria pinjaman. (DFD<br>4.1.1)<br>2. OJK menyediakan daftar resmi, lalu sistem memvalidasi data dengan daftar tersebut.<br>(DFD 4.1.2)<br>3. Sistem menyimpan data yang valid ke Data Penyelenggara. (DFD 4.1.3)<br>4. Sistem menampilkan konfirmasi kepada Penyelenggara Pinjol. (DFD 4.1)<br>**Alur alternatif:**<br>Pada langkah 2, jika data tidak sesuai daftar resmi OJK, sistem menolak data dan<br>menampilkan alasan penolakan.<br>**Kondisi akhir:**Data penyelenggara yang valid tersimpan di Data Penyelenggara.<br>**Relasi:**Tidak ada relasi dengan use case lain. Aktor pendukung: OJK.|
|**UC-08**<br>**Memperbarui**<br>**Kriteria & Bobot**|**Deskripsi:**Sistem memperbarui kriteria dan bobot penilaian sesuai ketentuan OJK.<br>**Kondisi awal:**Ketentuan kriteria dan bobot terbaru dari OJK tersedia.<br>**Alur utama:**<br>1. OJK menyampaikan ketentuan kriteria dan bobot. (DFD 4.2)<br>2. Sistem memperbarui kriteria dan bobot di Data Penyelenggara. (DFD 4.2)<br>3. Sistem menampilkan konfirmasi pembaruan. (DFD 4.2)<br>**Alur alternatif:**<br>Pada langkah 2, jika ketentuan tidak lengkap, sistem menolak pembaruan dan meminta<br>ketentuan dikirim ulang.<br>**Kondisi akhir:**Kriteria dan bobot terbaru tersimpan di Data Penyelenggara.<br>**Relasi:**Tidak ada relasi dengan use case lain.|
|**UC-09**<br>**Menonaktifkan**|**Deskripsi:**Sistem mengubah status penyelenggara yang izinnya dicabut OJK menjadi<br>ilegal.|



8 

|**Penyelenggara**<br>**Izin Dicabut**|**Kondisi awal:**Data penyelenggara yang dicabut izinnya ada di Data Penyelenggara.<br>**Alur utama:**<br>1. OJK menyampaikan info izin dicabut, lalu sistem mencari penyelenggara yang<br>dicabut. (DFD 4.3.1)<br>2. Sistem mengubah status penyelenggara menjadi ilegal. (DFD 4.3.2)<br>3. Sistem menyimpan perubahan ke Data Penyelenggara. (DFD 4.3.3)<br>**Alur alternatif:**<br>Pada langkah 1, jika penyelenggara tidak ditemukan, sistem menampilkan pesan data<br>tidak ada dan tidak mengubah apa pun.<br>**Kondisi akhir:**Status penyelenggara menjadi ilegal dan perubahan tersimpan.<br>**Relasi:**Tidak ada relasi dengan use case lain.|
|---|---|
|**UC-10**<br>**Memvalidasi**<br>**Kelengkapan**<br>**Data**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem memeriksa kelengkapan<br>dan kewajaran isian profil sebelum disimpan.<br>**Kondisi awal:**Pengguna sudah mengirim formulir pada UC-02.<br>**Alur utama:**<br>1. Use case pemanggil (UC-02) mengirim data isian. (DFD 1.3)<br>2. Sistem memeriksa semua isian wajib sudah terisi. (DFD 1.3)<br>3. Sistem memeriksa penghasilan, jumlah pinjaman, dan tenor berupa angka yang wajar.<br>(DFD 1.3)<br>4. Sistem menyatakan data valid dan meneruskannya untuk disimpan. (DFD 1.3)<br>**Alur alternatif:**<br>Pada langkah 2 atau 3, jika data tidak lengkap atau tidak wajar, sistem menyatakan data<br>belum lengkap dan mengembalikan Pengguna ke formulir.<br>**Kondisi akhir:**Data valid diteruskan untuk disimpan, atau dikembalikan ke Pengguna.<br>**Relasi:**Di-include oleh UC-02 (wajib).|
|**UC-11**<br>**Mencari**<br>**Penyelenggara**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem mencari nama<br>penyelenggara atau aplikasi yang dimasukkan Pengguna.<br>**Kondisi awal:**Pengguna sudah memasukkan nama penyelenggara atau nama aplikasi<br>pada UC-03.<br>**Alur utama:**<br>1. Use case pemanggil (UC-03) mengirim nama penyelenggara dan nama aplikasi.<br>(DFD 2.1)<br>2. Sistem mencari nama tersebut di Data Penyelenggara. (DFD 2.1)<br>3. Sistem meneruskan hasil pencarian ke UC-12. (DFD 2.1)<br>**Alur alternatif:**<br>Pada langkah 2, jika nama tidak ada di Data Penyelenggara, sistem meneruskan hasil<br>kosong ke UC-12.<br>**Kondisi akhir:**Data penyelenggara ditemukan atau dinyatakan tidak ada.|



9 

||**Relasi:**Di-include oleh UC-03 (wajib).|
|---|---|
|**UC-12**<br>**Memeriksa**<br>**Status Izin**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem mencocokkan nama dan<br>nomor izin dengan data izin OJK, lalu menetapkan status legal atau ilegal.<br>**Kondisi awal:**Hasil pencarian dari UC-11 tersedia.<br>**Alur utama:**<br>1. Sistem mengambil data izin penyelenggara dari Data Penyelenggara. (DFD 2.2.1)<br>2. Sistem mencocokkan nama dan nomor izin. (DFD 2.2.2)<br>3. Sistem menetapkan status legal atau ilegal. (DFD 2.2.3)<br>4. Sistem meneruskan status ke UC-13. (DFD 2.2.3)<br>**Alur alternatif:**<br>Pada langkah 2, jika nama atau nomor izin tidak cocok, atau izin sudah dicabut, sistem<br>menetapkan status ilegal.<br>**Kondisi akhir:**Status legal atau ilegal sudah ditetapkan.<br>**Relasi:**Di-include oleh UC-03 (wajib).|
|**UC-13**<br>**Menampilkan**<br>**Peringatan**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem menampilkan status legal<br>atau ilegal dan peringatan kepada Pengguna.<br>**Kondisi awal:**Status izin dari UC-12 tersedia.<br>**Alur utama:**<br>1. Use case pemanggil (UC-03) mengirim status izin, serta izin mencurigakan dari<br>UC-15 bila ada. (DFD 2.4)<br>2. Sistem menyusun status dan peringatan. (DFD 2.4)<br>3. Sistem menampilkan status dan peringatan kepada Pengguna. (DFD 2.4)<br>**Alur alternatif:**<br>Pada langkah 2, jika status ilegal, sistem menambahkan peringatan agar Pengguna tidak<br>memberikan data pribadi kepada aplikasi.<br>**Kondisi akhir:**Pengguna membaca status dan peringatan.<br>**Relasi:**Di-include oleh UC-03 (wajib).|
|**UC-14**<br>**Menghitung &**<br>**Mengurutkan**<br>**Alternatif**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem menilai tiap pinjaman<br>legal berdasarkan kriteria berbobot, lalu mengurutkan hasilnya.<br>**Kondisi awal:**Profil Pengguna dan daftar pinjaman legal tersedia.<br>**Alur utama:**<br>1. Sistem mengambil daftar pinjaman legal dari Data Penyelenggara. (DFD 3.1)<br>2. Sistem mengambil kriteria (bunga, biaya, tenor, plafon). (DFD 3.2.1)<br>3. Sistem memberi bobot kriteria sesuai profil Pengguna. (DFD 3.2.2)<br>4. Sistem menghitung nilai akhir tiap alternatif. (DFD 3.2.3)<br>5. Sistem mengurutkan alternatif berdasarkan nilai akhir. (DFD 3.3)<br>**Alur alternatif:**<br>Padalangkah 1, jika daftarpinjaman legal kosong, sistem mengembalikan hasil kosong|



10 

||ke UC-04.<br>**Kondisi akhir:**Daftar alternatif terurut dari nilai tertinggi.<br>**Relasi:**Di-include oleh UC-04 (wajib).|
|---|---|
|**UC-15**|**Deskripsi:**Use case pendukung tanpa aktor langsung. Sistem membandingkan izin yang|
|**Memeriksa Ciri**|diminta aplikasi dengan izin yang diperbolehkan, lalu menandai izin mencurigakan.|
|**Aplikasi Ilegal**|**Kondisi awal:**Pengguna memasukkan daftar izin yang diminta aplikasi pada UC-03.<br>**Alur utama:**<br>1. Sistem mengambil daftar izin yang diminta aplikasi. (DFD 2.3.1)<br>2. Sistem membandingkan daftar tersebut dengan izin yang diperbolehkan dari Data<br>Penyelenggara. (DFD 2.3.2)<br>3. Sistem menandai izin yang tidak diperbolehkan sebagai izin mencurigakan. (DFD<br>2.3.3)<br>4. Sistem meneruskan izin mencurigakan ke UC-13. (DFD 2.3.3)<br>**Alur alternatif:**|
||Pada langkah 3, jika semua izin diperbolehkan, sistem tidak menandai izin apa pun.<br>**Kondisi akhir:**Izin mencurigakan tertandai dan diteruskan untuk ditampilkan.<br>**Relasi:**Memperluas (extend) UC-03, hanya dijalankan bila Pengguna memasukkan<br>daftar izin aplikasi (opsional).|



11 

