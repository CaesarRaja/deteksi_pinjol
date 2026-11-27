// Seed data standing in for the "Data Penyelenggara" / "Data Penyelenggara OJK".
// In v1.0 the PRD assumes these lists are maintained manually by the OJK role.

import type {
  Kriteria,
  MateriEdukasi,
  Pengguna,
  Penyelenggara,
  ProdukPinjaman,
} from "./types";

export const penggunaAwal: Pengguna = {
  idPengguna: "292403",
  nama: "Caesar Raja Yusri",
  email: "caesar.yusri@email.com",
  noPonsel: "081234567890",
  statusVerifikasi: "Belum Terverifikasi",
  peran: "Pengguna",
};

export const daftarPenyelenggara: Penyelenggara[] = [
  {
    idPenyelenggara: "10001",
    nama: "PT Kredit Mega Finansial Indonesia",
    namaAplikasi: "Kredit Mega",
    nomorIzin: "POJK 10/2022/KMK-01",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "10002",
    nama: "PT Dana Cepat Nusantara",
    namaAplikasi: "DanaCepat",
    nomorIzin: "POJK 12/2022/KMK-015",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "10003",
    nama: "PT Pinjaman Aman Bersama",
    namaAplikasi: "PinjamanAman",
    nomorIzin: "POJK 08/2021/KMK-022",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "10004",
    nama: "PT Solusi Kita Abadi",
    namaAplikasi: "SolusiKita",
    nomorIzin: "POJK 05/2020/KMK-041",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "10005",
    nama: "PT Tunai Kilat Prima",
    namaAplikasi: "TunaiKilat",
    nomorIzin: "POJK 18/2023/KMK-003",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "10006",
    nama: "PT Finansial Rakyat Mandiri",
    namaAplikasi: "FinansialRakyat",
    nomorIzin: "POJK 14/2022/KMK-019",
    statusLegal: "Ilegal", // izin dicabut via UC-09
  },
];

/** Daftar resmi OJK — used by UC-07 to validate new provider data. */
export const daftarResmiOJK = daftarPenyelenggara.map((p) => ({
  nama: p.nama,
  nomorIzin: p.nomorIzin,
}));

export const daftarProduk: ProdukPinjaman[] = [
  {
    idProduk: "20001",
    idPenyelenggara: "10001",
    namaProduk: "Kredit Mega Tunai",
    bunga: 12,
    biaya: 25000,
    tenorMaks: 12,
    plafon: 50000000,
  },
  {
    idProduk: "20002",
    idPenyelenggara: "10002",
    namaProduk: "DanaCepat Flexi",
    bunga: 18,
    biaya: 15000,
    tenorMaks: 6,
    plafon: 20000000,
  },
  {
    idProduk: "20003",
    idPenyelenggara: "10003",
    namaProduk: "PinjamanAman Plus",
    bunga: 9,
    biaya: 50000,
    tenorMaks: 18,
    plafon: 100000000,
  },
  {
    idProduk: "20004",
    idPenyelenggara: "10004",
    namaProduk: "SolusiKita Mikro",
    bunga: 24,
    biaya: 0,
    tenorMaks: 3,
    plafon: 5000000,
  },
  {
    idProduk: "20005",
    idPenyelenggara: "10005",
    namaProduk: "TunaiKilat Cepat",
    bunga: 15,
    biaya: 35000,
    tenorMaks: 12,
    plafon: 30000000,
  },
  // Products from an Ilegal provider — must never appear in recommendations.
  {
    idProduk: "20006",
    idPenyelenggara: "10006",
    namaProduk: "FinansialRakyat Instan",
    bunga: 2,
    biaya: 0,
    tenorMaks: 24,
    plafon: 100000000,
  },
];

/** Bobot OJK. Total wajib 100%. cost = smaller is better, benefit = larger is better. */
export const kriteriaAwal: Kriteria[] = [
  { idKriteria: "101", nama: "Bunga", bobot: 35, arah: "cost" },
  { idKriteria: "102", nama: "Biaya", bobot: 20, arah: "cost" },
  { idKriteria: "103", nama: "Tenor", bobot: 20, arah: "benefit" },
  { idKriteria: "104", nama: "Plafon", bobot: 25, arah: "benefit" },
];

/**
 * CAMILAN — aturan OJK: pinjol legal hanya boleh mengakses
 * CAmera, MIkrofon, dan Lokasi. Kontak, galeri/foto, dan SMS dilarang.
 * Dipakai UC-15 untuk menandai izin mencurigakan.
 */
export const daftarIzinDiperbolehkan: string[] = [
  "CAMERA",
  "MICROPHONE",
  "RECORD_AUDIO",
  "ACCESS_FINE_LOCATION",
  "ACCESS_COARSE_LOCATION",
  "LOCATION",
  "INTERNET",
  "VIBRATE",
  "WAKE_LOCK",
];

/** Izin yang secara eksplisit melanggar CAMILAN (dipakai untuk pesan peringatan). */
export const izinDilarang: string[] = [
  "READ_CONTACTS",
  "WRITE_CONTACTS",
  "READ_SMS",
  "RECEIVE_SMS",
  "READ_EXTERNAL_STORAGE",
  "WRITE_EXTERNAL_STORAGE",
  "READ_CALL_LOG",
  "CALL_LOG",
];

export const daftarMateriEdukasi: MateriEdukasi[] = [
  {
    idMateri: "0001",
    topik: "Ciri-Ciri Pinjol Ilegal",
    ringkasan: "Kenali tanda-tanda aplikasi pinjaman online yang tidak berizin OJK.",
    ikon: "gpp_maybe",
    isi: [
      "Pinjol ilegal umumnya menawarkan pencairan instan tanpa proses verifikasi yang jelas dan tanpa meminta persetujuan data yang transparan.",
      "Tanda paling umum: bunga harian di atas 0,1% per hari, biaya admin tidak dijelaskan di awal, serta tenor sangat pendek (1–7 hari).",
      "Aplikasi ilegal sering meminta akses berlebihan seperti kontak, galeri foto, dan rekaman suara tanpa kebutuhan usaha yang jelas.",
      "Penagihan dilakukan dengan cara kasar, termasuk ancaman, penyebaran data pribadi, atau kontak kepada orang di luar peminjam.",
      "Selalu cek nama penyelenggara dan nomor izin melalui kanal resmi OJK sebelum mengisi data pribadi.",
    ],
  },
  {
    idMateri: "0002",
    topik: "Pentingnya Izin OJK",
    ringkasan: "Mengapa izin resmi OJK menjadi syarat utama pinjaman online yang aman.",
    ikon: "verified_user",
    isi: [
      "Izin OJK menandakan penyelenggara telah memenuhi ketentuan POJK tentang bunga, biaya, tenor, dan perlindungan data konsumen.",
      "Penyelenggara berizin wajib melaporkan data pinjaman dan tunduk pada pengawasan serta sanksi administratif OJK.",
      "Status izin dapat dicabut. Karena itu, periksa kembali status penyelenggara setiap kali akan mengajukan pinjaman.",
      "Nomor izin resmi biasanya berformat POJK ... dan tercantum jelas di aplikasi serta situs penyelenggara.",
    ],
  },
  {
    idMateri: "0003",
    topik: "Izin Aplikasi Mencurigakan",
    ringkasan: "Pahami izin ponsel yang seharusnya tidak diminta aplikasi pinjaman.",
    ikon: "mobile_friendly",
    isi: [
      "Aplikasi pinjaman yang wajar umumnya hanya memerlukan izin internet, penyimpanan, dan notifikasi.",
      "Izin mengakses kontak, galeri, kamera, mikrofon, atau lokasi harus dipertanyakan bila tidak berkaitan dengan proses verifikasi identitas.",
      "Izin READ_SMS dan RECEIVE_SMS berisiko karena dapat membaca kode OTP dan pesaingan pribadi Anda.",
      "Jika sebuah aplikasi menolak beroperasi tanpa izin mencurigakan, sebaiknya batalkan dan laporkan.",
    ],
  },
  {
    idMateri: "0004",
    topik: "Kemampuan Membayar",
    ringkasan: "Prinsip menghitung cicilan agar pinjaman tidak memberatkan keuangan bulanan.",
    ikon: "savings",
    isi: [
      "Sebelum meminjam, hitung penghasilan dikurangi pengeluaran tetap untuk mengetahui sisa kemampuan bayar bulanan.",
      "Pastikan total cicilan tidak melebihi 30% dari penghasilan bulanan Anda.",
      "Pilih tenor yang sesuai dengan kemampuan bayar, bukan sekadar tenor maksimal yang ditawarkan produk.",
      "Mengambil pinjaman untuk melunasi pinjaman lain tanpa perhitungan yang jelas dapat memperparah beban utang.",
    ],
  },
  {
    idMateri: "0005",
    topik: "Penagihan & Perlindungan Konsumen",
    ringkasan: "Apa yang boleh dan tidak boleh dilakukan penagih pinjaman online legal.",
    ikon: "gavel",
    isi: [
      "Penagihan oleh penyelenggara berizin harus dilakukan dengan sopan, pada jam kerja, dan tanpa ancaman atau kekerasan.",
      "Penyelenggara dilarang menghubungi kontak pribadi peminjam tanpa persetujuan dan dilarang mempublikasikan data utang Anda.",
      "Jika mengalami penagihan tidak wajar, simpan bukti dan laporkan ke OJK melalui kanal resmi.",
      "Pinjol ilegal tidak memiliki mekanisme pengaduan resmi, sehingga perlindungan hukum bagi konsumen menjadi sangat terbatas.",
    ],
  },
];

export const formatRupiah = (value: number): string =>
  "Rp" + value.toLocaleString("id-ID");

export const formatTanggal = (iso: string): string => {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const hariIni = (): string => new Date().toISOString().slice(0, 10);
