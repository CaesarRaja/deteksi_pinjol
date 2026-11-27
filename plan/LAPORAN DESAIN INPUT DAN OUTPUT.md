### **LAPORAN** 

### **DESAIN INPUT DAN DESAIN OUTPUT** 

### **PERANCANGAN SISTEM REKOMENDASI PINJAMAN ONLINE LEGAL** 

### **BERDASARKAN** 

### **PROFIL RISIKO DAN KEMAMPUAN MEMBAYAR PENGGUNA** 

_Diajukan untuk Memenuhi Salah Satu Tugas Terstruktur dalam Mata Kuliah_ 

_System Design and Analysis Method_ 



<!-- Start of picture text -->
SJECH M. DJAMIL DJAMBEK<br>BUKITTINGGL<br><!-- End of picture text -->

### **Dosen Pengampu :** 

### **SARWO DERTA, S.Kom, SS, M.Kom** 

**Disusun Oleh :** 

### **CAESAR RAJA YUSRI : 2924034** 

### **PROGRAM STUDI INFORMATIKA FAKULTAS SAINS DAN TEKNOLOGI** 

### **UNIVERSITAS ISLAM NEGERI SJECH M. DJAMIL DJAMBEK BUKITTINGGI** 

**TA.2026** 

# **DESAIN INPUT DAN DESAIN OUTPUT** 

Bagian ini menyajikan rancangan antarmuka masukan (Desain Input) dan rancangan cetakan keluaran (Desain Output) untuk Sistem Rekomendasi Pinjaman Online Legal. Seluruh spesifikasi atribut diturunkan secara konsisten dari Use Case Diagram, Activity Diagram, Sequence Diagram, dan sebelas class pada Class Diagram. 

## **A. Keterangan Simbol dan Notasi Desain Input & Output** 

|**Notasi / Simbol**|**Nama Komponen**|**Keterangan Fungsi pada Desain Input dan Output**|
|---|---|---|
|**`X(n)`**|Tipe Data Karakter /<br>Alfanumerik|Menyatakan medan (field) masukan atau kolom<br>keluaran bertipe karakter, teks, atau gabungan huruf<br>dan angka dengan panjang maksimal n karakter<br>(contoh: X(40) untuk Nama Penyelenggara).|
|**`9(n)`**|Tipe Data Numerik /<br>Angka|Menyatakan medan masukan atau kolom keluaran<br>bertipe angka bulat atau nominal uang dengan panjang<br>maksimal n digit (contoh: 9(6) untuk ID Pengguna<br>atau 9(9) untuk Penghasilan per Bulan).|
|**`Date`**|Tipe Data Tanggal|Menyatakan komponen masukan atau keluaran berupa<br>penanggalan kalender (format DD/MM/YYYY).|
|**`[ X(n) |`**<br>**`]`**<br>**▽**|Komponen Pilihan<br>(Dropdown / Combo<br>Box)|Simbol segitiga terbalik ( ) pada sisi kanan kotak<br>▽<br>input menunjukkan bahwa pengguna memilih nilai<br>dari daftar opsi yang tersedia pada sistem.|
|**`Z`**|Simbol Perulangan<br>Baris Data Tabel<br>Output|Garis zig-zag vertikal (Z) di antara notasi baris<br>pertama dan baris terakhir pada kolom tabel laporan<br>menunjukkan bahwa baris data dicetak berulang<br>sesuai jumlah rekaman riwayat atau data.|
|**`] Judul & ]`**<br>**`Isi`**|<br>Penanda Struktur<br>Laporan Output|Kurung penanda di sisi kanan diagram output yang<br>memisahkan bagian kepala laporan (Judul) dan bagian<br>tabel rincian data (Isi), dilengkapi pengesahan tanda<br>tangan di kanan bawah.|



## **B. Desain Input (Rancangan Form Entri Data)** 

### **E.1 Desain Input Entri Verifikasi Identitas Pengguna** 

Desain input Entri Verifikasi Identitas digunakan oleh Pengguna untuk memasukkan email atau nomor ponsel sebelum memakai fitur sistem (UC-01). Sistem mencocokkan data tersebut dengan data akun pada Profil Pengguna, lalu menetapkan status verifikasi sesuai atribut pada Class Pengguna. Kotak masukan memakai notasi 9(n) untuk kode numerik, X(n) untuk karakter alfanumerik, dan komponen pilihan (▽) untuk Status Verifikasi. 



<!-- Start of picture text -->
Entri Verifikasi Identitas<br><!-- End of picture text -->

_Gambar E.1 Desain Input Entri Verifikasi Identitas (Pengguna)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Pengguna|**`9(6)`**|Text Box|Primary Key akun pengguna<br>(Numerik 6 digit)|
|Email|**`X(40)`**|Text Box|Email aktif untuk verifikasi<br>identitas|
|Nomor Ponsel|**`X(13)`**|Text Box|Nomor ponsel aktif untuk<br>verifikasi identitas|
|Status Verifikasi|**`X(20)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Belum Terverifikasi /<br>Terverifikasi|



### **E.2 Desain Input Entri Profil dan Kebutuhan Pinjaman** 

Desain input Entri Profil dan Kebutuhan Pinjaman digunakan oleh Pengguna untuk mengisi data keuangan, jumlah pinjaman, tenor, dan profil risiko (UC-02). Sistem memvalidasi kelengkapan isian (UC-10) sebelum menyimpan data ke Profil Pengguna. Penghasilan, pengeluaran, dan jumlah pinjaman memakai notasi numerik 9(n), sedangkan Profil Risiko memakai komponen pilihan (▽) sesuai Class ProfilPinjaman. 



_Gambar E.2 Desain Input Entri Profil dan Kebutuhan Pinjaman (ProfilPinjaman)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Pengguna|**`9(6)`**|Text Box|Foreign Key ke akun Pengguna<br>pemilik profil|
|Penghasilan per Bulan<br>(Rp)|**`9(9)`**|Text Box|Penghasilan bulanan Pengguna|
|Pengeluaran per Bulan<br>(Rp)|**`9(9)`**|Text Box|Pengeluaran bulanan Pengguna|
|Jumlah Pinjaman (Rp)|**`9(9)`**|Text Box|Jumlah pinjaman yang<br>dibutuhkan|
|Tenor (Bulan)|**`9(2)`**|Text Box|Lama cicilan pinjaman dalam<br>bulan|
|Profil Risiko|**`X(10)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Rendah / Sedang / Tinggi|



### **E.3 Desain Input Entri Pemeriksaan Legalitas Pinjol** 

Desain input Entri Pemeriksaan Legalitas Pinjol digunakan oleh Pengguna untuk memeriksa apakah aplikasi pinjol berizin OJK (UC-03). Pengguna mengisi nama penyelenggara atau aplikasi. Bila Pengguna mengisi daftar izin yang diminta aplikasi, sistem menjalankan pemeriksaan ciri aplikasi ilegal (UC-15). Kolom Izin Mencurigakan, Status Legal, dan Peringatan terisi otomatis oleh sistem sesuai Class HasilVerifikasi. 



<!-- Start of picture text -->
Entri Pemeriksaan Legalitas Pinjol<br>‘x(106)<br><!-- End of picture text -->

_Gambar E.3 Desain Input Entri Pemeriksaan Legalitas Pinjol (HasilVerifikasi & IzinDiperbolehkan)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Riwayat|**`9(6)`**|Text Box|Primary Key riwayat verifikasi<br>(Numerik 6 digit)|
|Tanggal Verifikasi|**`Date`**|Date Picker<br>(Tanggal)|Tanggal pemeriksaan legalitas<br>dilakukan|
|Nama Penyelenggara /<br>Aplikasi|**`X(40)`**|Text Box|Nama penyelenggara atau aplikasi<br>pinjol yang diperiksa|
|Daftar Izin yang Diminta|**`X(100)`**|Text Area|Izin yang diminta aplikasi<br>(opsional, untuk UC-15)|



|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|Izin Mencurigakan|**`X(60)`**|Text Area|Izin yang tidak ada pada daftar<br>izin diperbolehkan (otomatis)|
|Status Legal|**`X(15)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Legal / Ilegal / Tidak<br>Terdaftar (otomatis)|
|Peringatan|**`X(80)`**|Text Area|Pesan peringatan bagi Pengguna<br>(otomatis)|



### **E.4 Desain Input Entri Permintaan Rekomendasi Pinjaman** 

Desain input Entri Permintaan Rekomendasi Pinjaman digunakan oleh Pengguna untuk meminta daftar pinjaman legal yang sesuai dengan profil dan kebutuhannya (UC-04). Sistem mengambil data profil dari Profil Pengguna, menghitung dan mengurutkan alternatif pinjaman (UC-14), lalu menyimpan riwayat rekomendasi. Tanggal permintaan memakai tipe Date, sedangkan Profil Risiko memakai komponen pilihan (▽). 



<!-- Start of picture text -->
Entri Permintaan Rekomendasi Pinjaman<br>Tanggal Permintaan :<br>Jmlah Pinjaman (Rp) :<br>Tenor (Bulan) :<br><!-- End of picture text -->

_Gambar E.4 Desain Input Entri Permintaan Rekomendasi Pinjaman (HasilRekomendasi)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Riwayat|**`9(6)`**|Text Box|Primary Key riwayat rekomendasi<br>(Numerik 6 digit)|
|ID Pengguna|**`9(6)`**|Text Box|Foreign Key ke akun Pengguna<br>peminta|
|Tanggal Permintaan|**`Date`**|Date Picker<br>(Tanggal)|Tanggal Pengguna meminta<br>rekomendasi|
|Jumlah Pinjaman (Rp)|**`9(9)`**|Text Box|Jumlah pinjaman yang<br>dibutuhkan (dari profil)|
|Tenor (Bulan)|**`9(2)`**|Text Box|Lama cicilan pinjaman (dari<br>profil)|
|Profil Risiko|**`X(10)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Rendah / Sedang / Tinggi|



### **E.5 Desain Input Entri Pemilihan Materi Edukasi** 

Desain input Entri Pemilihan Materi Edukasi digunakan oleh Pengguna untuk memilih topik edukasi risiko pinjol ilegal (UC-05). Setelah Pengguna memilih topik, sistem mengambil materi dari Materi Edukasi dan menampilkan isinya pada kolom Isi Materi. Atribut Topik memakai komponen pilihan (▽) sesuai Class MateriEdukasi. 



<!-- Start of picture text -->
Entri Pemilihan Materi Edukasi<br>‘x(100)<br><!-- End of picture text -->

_Gambar E.5 Desain Input Entri Pemilihan Materi Edukasi (MateriEdukasi)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Materi|**`9(4)`**|Text Box|Primary Key materi edukasi<br>(Numerik 4 digit)|
|Topik|**`X(40)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan topik edukasi risiko pinjol<br>ilegal|
|Isi Materi|**`X(100)`**|Text Area|Uraian materi topik terpilih<br>(ditampilkan sistem)|



### **E.6 Desain Input Entri Periode dan Filter Laporan** 

Desain input Entri Periode dan Filter Laporan digunakan oleh Pengguna untuk memilih periode, filter, dan format laporan verifikasi dan rekomendasi (UC-06). Sistem merekap riwayat sesuai pilihan, menyusun tabel dan grafik, lalu menghasilkan laporan PDF atau Excel. Periode memakai dua tanggal bertipe Date, sedangkan Filter dan Format memakai komponen pilihan (▽) sesuai Class Laporan. 



<!-- Start of picture text -->
Entri Periode dan Filter Laporan<br>1D Laporan :<br>Periode Awval :<br><!-- End of picture text -->

_Gambar E.6 Desain Input Entri Periode dan Filter Laporan (Laporan)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Laporan|**`9(6)`**|Text Box|Primary Key laporan (Numerik 6<br>digit)|
|Periode Awal|**`Date`**|Date Picker<br>(Tanggal)|Tanggal awal periode laporan|
|Periode Akhir|**`Date`**|Date Picker<br>(Tanggal)|Tanggal akhir periode laporan|
|Filter|**`X(20)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Verifikasi /<br>Rekomendasi / Semua|
|Format|**`X(10)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan format ekspor: PDF /<br>Excel|



### **E.7 Desain Input Entri Data Penyelenggara Pinjol dan Status Izin** 

Desain input Entri Data Penyelenggara Pinjol digunakan oleh Penyelenggara Pinjol untuk menambah atau mengubah data penyelenggara (UC-07). Sistem memvalidasi data dengan daftar resmi OJK sebelum menyimpan. OJK memakai form yang sama untuk mengubah status penyelenggara yang izinnya dicabut menjadi Ilegal (UC-09). Atribut mengikuti Class PenyelenggaraPinjol. 



<!-- Start of picture text -->
EntriPenyelenggaraData Pinjol<br>1D Penyelenggara :<br><!-- End of picture text -->

_Gambar E.7 Desain Input Entri Data Penyelenggara Pinjol (PenyelenggaraPinjol)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Penyelenggara|**`9(5)`**|Text Box|Primary Key penyelenggara<br>(Numerik 5 digit)|
|Nama Penyelenggara|**`X(40)`**|Text Box|Nama resmi penyelenggara pinjol|
|Nomor Izin OJK|**`X(25)`**|Text Box|Nomor izin penyelenggara dari<br>OJK|
|Status Legal|**`X(15)`**|Combo Box / Pilihan<br>( )<br>▽|Pilihan: Legal / Ilegal (izin<br>dicabut)|



### **E.8 Desain Input Entri Data Produk Pinjaman** 

Desain input Entri Data Produk Pinjaman digunakan oleh Penyelenggara Pinjol untuk memasukkan kriteria pinjaman yang ditawarkan (UC-07). Satu penyelenggara menawarkan satu atau lebih produk, sehingga ID Penyelenggara dipilih dari daftar (▽). Bunga, biaya, tenor, dan plafon memakai notasi numerik 9(n) sesuai Class ProdukPinjaman. 



<!-- Start of picture text -->
Entri Data Produk Pinjaman<br><!-- End of picture text -->

_Gambar E.8 Desain Input Entri Data Produk Pinjaman (ProdukPinjaman)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Produk|**`9(5)`**|Text Box|Primary Key produk pinjaman<br>(Numerik 5 digit)|
|ID Penyelenggara|**`9(5)`**|Combo Box / Pilihan<br>( )<br>▽|Foreign Key ke penyelenggara<br>penawar produk|
|Nama Produk|**`X(40)`**|Text Box|Nama produk pinjaman|
|Bunga (%)|**`9(3)`**|Text Box|Persentase bunga produk<br>pinjaman|
|Biaya (Rp)|**`9(7)`**|Text Box|Biaya layanan produk pinjaman|
|Tenor Maksimal (Bulan)|**`9(2)`**|Text Box|Lama cicilan maksimal produk|
|Plafon (Rp)|**`9(9)`**|Text Box|Batas maksimal jumlah pinjaman|



### **E.9 Desain Input Entri Kriteria dan Bobot Penilaian** 

Desain input Entri Kriteria dan Bobot Penilaian digunakan oleh OJK untuk memperbarui kriteria dan bobot yang dipakai sistem saat menghitung rekomendasi (UC-08). Sistem menolak pembaruan bila ketentuan tidak lengkap. Atribut mengikuti Class Kriteria, dengan bobot bertipe numerik 9(3). 



<!-- Start of picture text -->
Entri Kriteria dan Bobot Penilaian<br>ID Keiteria :<br><!-- End of picture text -->

_Gambar E.9 Desain Input Entri Kriteria dan Bobot Penilaian (Kriteria)_ 

|**Nama Field Input**|**Notasi**<br>**Tipe**|**Komponen Input**|**Keterangan Atribut Class**|
|---|---|---|---|
|ID Kriteria|**`9(3)`**|Text Box|Primary Key kriteria (Numerik 3<br>digit)|
|Nama Kriteria|**`X(30)`**|Text Box|Nama kriteria penilaian pinjaman|
|Bobot (%)|**`9(3)`**|Text Box|Bobot kriteria sesuai ketentuan<br>OJK|



## **C. Desain Output (Rancangan Laporan Verifikasi dan Rekomendasi)** 

Desain output memodelkan dokumen cetakan laporan yang dihasilkan sistem untuk Pengguna pada use case Melihat Laporan Verifikasi & Rekomendasi (UC-06, Class Laporan). Setiap rancangan laporan terdiri atas bagian Judul, bagian Isi yang memuat notasi tipe data pada baris awal dan akhir beserta simbol perulangan vertikal (Z), serta bagian pengesahan tanda tangan di sudut kanan bawah. 

### **F.1 Desain Output Laporan Hasil Verifikasi Legalitas Pinjol** 

Desain output Laporan Hasil Verifikasi Legalitas Pinjol menyajikan rekap hasil pemeriksaan legalitas aplikasi pinjol pada periode terpilih (UC-03 dan UC-06). Bagian Judul memuat identitas laporan dan periode. Bagian Isi menampilkan tabel rincian hasil verifikasi dengan simbol garis zig-zag vertikal (Z) yang menandakan perulangan baris data dari baris pertama hingga baris terakhir. Kolom Rincian Hasil Pemeriksaan dibagi menjadi tiga sub-kolom, yaitu Status Legal, Izin Mencurigakan, dan Peringatan. 



<!-- Start of picture text -->
Laporan Hasil Verifikasi Legalitas Pinjol<br>[a=|a<br>=<br>wo | ww | ow om a we we<br><!-- End of picture text -->

_Gambar F.1 Desain Output Laporan Hasil Verifikasi Legalitas Pinjol_ 

|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**No**|**`9(2)`**|Nomor urut baris laporan verifikasi (Numerik 2 digit)|
|**ID Riwayat**|**`9(6)`**|Kode unik riwayat verifikasi (Numerik 6 digit)|
|**Tanggal**|**`Date`**|Tanggal pemeriksaan legalitas dilakukan|
|**Nama Aplikasi**|**`X(40)`**|Nama penyelenggara atau aplikasi yang diperiksa|
|**Status Legal**|**`X(15)`**|Status hasil pemeriksaan: Legal / Ilegal / Tidak Terdaftar|



|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**Izin Mencurigakan**|**`X(60)`**|Izin aplikasi yang tidak ada pada daftar izin diperbolehkan|
|**Peringatan**|**`X(80)`**|Pesan peringatan bagi Pengguna|



### **F.2 Desain Output Laporan Hasil Rekomendasi Pinjaman** 

Desain output Laporan Hasil Rekomendasi Pinjaman menyajikan daftar pinjaman legal yang direkomendasikan sistem kepada Pengguna pada periode terpilih (UC-04 dan UC-06). Kolom Rincian Penilaian Rekomendasi dibagi menjadi tiga sub-kolom, yaitu Peringkat, Nilai Akhir, dan Alasan. Ketiganya berasal dari hasil perhitungan dan pengurutan alternatif pinjaman pada Class HasilRekomendasi. 



<!-- Start of picture text -->
Laporan Hasil Rekomendasi Pinjaman<br>[~[— [a | oo Se<br>oz) | pate (a0) x(@0) ote) ots) (60)<br>55<br>|<br>Ly |<br>9(2) DateL x(40) ‘x(40)lL 9(2)L|L9(3) (60)L<br><!-- End of picture text -->

_Gambar F.2 Desain Output Laporan Hasil Rekomendasi Pinjaman_ 

|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**No**|**`9(2)`**|Nomor urut baris laporan rekomendasi (Numerik 2 digit)|
|**Tanggal**|**`Date`**|Tanggal Pengguna meminta rekomendasi|
|**Nama Penyelenggara**|**`X(40)`**|Nama penyelenggara pinjol penawar produk|
|**Nama Produk**|**`X(40)`**|Nama produk pinjaman yang direkomendasikan|
|**Peringkat**|**`9(2)`**|Urutan produk hasil perhitungan (Numerik 2 digit)|
|**Nilai Akhir**|**`9(3)`**|Nilai akhir hasil penilaian kriteria dan bobot|
|**Alasan**|**`X(60)`**|Alasan produk direkomendasikan kepada Pengguna|



### **F.3 Desain Output Laporan Daftar Penyelenggara Pinjol dan Status Izin** 

Desain output Laporan Daftar Penyelenggara Pinjol dan Status Izin menyajikan data penyelenggara yang tersimpan pada Data Penyelenggara beserta status legalitasnya (UC-07 dan UC-09). Laporan ini membantu Pengguna melihat penyelenggara yang berizin dan penyelenggara yang izinnya sudah dicabut. Kolom mengikuti atribut Class PenyelenggaraPinjol. 



<!-- Start of picture text -->
Laporan Daftar Penyelenggara Pinjol<br>Sistem Rekomendss Pinjaman Online Legal Jud<br>Peride Bulanan TA 2026<br>92) 95) x(40) x(25) x(25)<br>| 1<br>L L [ L<br>9(2) 9(5) ‘x(40) x(25) (15)<br>kiting<br>Pengguna<br><!-- End of picture text -->

_Gambar F.3 Desain Output Laporan Daftar Penyelenggara Pinjol dan Status Izin_ 

|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**No**|**`9(2)`**|Nomor urut baris laporan penyelenggara (Numerik 2 digit)|
|**ID Penyelenggara**|**`9(5)`**|Kode unik penyelenggara pinjol (Numerik 5 digit)|
|**Nama Penyelenggara**|**`X(40)`**|Nama resmi penyelenggara pinjol|
|**Nomor Izin OJK**|**`X(25)`**|Nomor izin penyelenggara dari OJK|
|**Status Legal**|**`X(15)`**|Status penyelenggara: Legal / Ilegal|



### **F.4 Desain Output Laporan Daftar Produk Pinjaman Legal** 

Desain output Laporan Daftar Produk Pinjaman Legal menyajikan produk pinjaman dari penyelenggara berizin yang menjadi bahan perhitungan rekomendasi (UC-04 dan UC-07). Kolom Ketentuan Produk Pinjaman dibagi menjadi empat sub-kolom numerik, yaitu Bunga, Biaya, Tenor, dan Plafon, sesuai atribut Class ProdukPinjaman. 



<!-- Start of picture text -->
Laporan Daftar Produk Pinjaman Legal<br>9(2) (5) x(40) [eee9(3) [ame(7) [meen9(2) [rman99) |<br>] | | bi<br>L} Lf [ [ [<br>9(2) 9(5) (40) 9(3) (7) 9(2) 9(9)<br><!-- End of picture text -->

_Gambar F.4 Desain Output Laporan Daftar Produk Pinjaman Legal_ 

|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**No**|**`9(2)`**|Nomor urut baris laporan produk (Numerik 2 digit)|
|**ID Produk**|**`9(5)`**|Kode unik produk pinjaman (Numerik 5 digit)|
|**Nama Produk**|**`X(40)`**|Nama produk pinjaman|
|**Bunga (%)**|**`9(3)`**|Persentase bunga produk pinjaman|
|**Biaya (Rp)**|**`9(7)`**|Biaya layanan produk pinjaman (Rp)|
|**Tenor (Bln)**|**`9(2)`**|Tenor maksimal produk dalam bulan|
|**Plafon (Rp)**|**`9(9)`**|Batas maksimal jumlah pinjaman (Rp)|



### **F.5 Desain Output Laporan Kriteria dan Bobot Penilaian** 

Desain output Laporan Kriteria dan Bobot Penilaian menyajikan kriteria dan bobot terbaru yang dipakai sistem saat menghitung rekomendasi (UC-08). Laporan ini memberi dasar bagi Pengguna untuk memahami alasan urutan rekomendasi. Kolom mengikuti atribut Class Kriteria. 



<!-- Start of picture text -->
Laporan Kriteria dan Bobot Penilaian<br>9(2) 9(3) ‘x(30) 9(3)<br>=<br>/<br>L L| L| L<br>9(2) 9(3) ‘x(30) 9(3)<br><!-- End of picture text -->

_Gambar F.5 Desain Output Laporan Kriteria dan Bobot Penilaian_ 

|**Kolom Tabel Output**|**Notasi**<br>**Tipe**|**Deskripsi Sumber Data & Format Cetakan**|
|---|---|---|
|**No**|**`9(2)`**|Nomor urut baris laporan kriteria (Numerik 2 digit)|
|**ID Kriteria**|**`9(3)`**|Kode unik kriteria penilaian (Numerik 3 digit)|
|**Nama Kriteria**|**`X(30)`**|Nama kriteria penilaian pinjaman|
|**Bobot (%)**|**`9(3)`**|Bobot kriteria sesuai ketentuan OJK|



