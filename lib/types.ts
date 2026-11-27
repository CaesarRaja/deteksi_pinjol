// Domain types derived from the PRD class diagram (11 classes).

export type StatusVerifikasi = "Belum Terverifikasi" | "Terverifikasi";
export type StatusLegal = "Legal" | "Ilegal" | "Tidak Terdaftar";
export type ProfilRisiko = "Rendah" | "Sedang" | "Tinggi";
export type Peran = "Pengguna" | "Penyelenggara" | "OJK";

export interface Pengguna {
  idPengguna: string;
  nama: string;
  email: string;
  noPonsel: string;
  statusVerifikasi: StatusVerifikasi;
  peran: Peran;
}

export interface ProfilPinjaman {
  idPengguna: string;
  penghasilan: number;
  pengeluaran: number;
  jumlahPinjaman: number;
  tenor: number;
  profilRisiko: ProfilRisiko;
}

export interface Penyelenggara {
  idPenyelenggara: string;
  nama: string;
  namaAplikasi: string;
  nomorIzin: string;
  statusLegal: "Legal" | "Ilegal";
}

export interface ProdukPinjaman {
  idProduk: string;
  idPenyelenggara: string;
  namaProduk: string;
  bunga: number; // percent per year
  biaya: number; // rupiah
  tenorMaks: number; // months
  plafon: number; // rupiah
}

export interface Kriteria {
  idKriteria: string;
  nama: string;
  bobot: number; // percent; total must be 100
  // "cost" criteria: lower is better; "benefit": higher is better.
  arah: "cost" | "benefit";
}

export interface HasilVerifikasi {
  idRiwayat: string;
  idPengguna: string;
  tanggal: string;
  namaAplikasi: string;
  statusLegal: StatusLegal;
  izinMencurigakan: string[];
  peringatan: string;
}

export interface RekomendasiItem {
  idProduk: string;
  namaProduk: string;
  namaPenyelenggara: string;
  nomorIzin: string;
  bunga: number;
  biaya: number;
  tenorMaks: number;
  plafon: number;
  nilaiAkhir: number;
  peringkat: number;
  alasan: string;
  cocok: boolean; // meets affordability & tenor/plafon constraints
}

export interface HasilRekomendasi {
  idRiwayat: string;
  idPengguna: string;
  tanggal: string;
  jumlahPinjaman: number;
  tenor: number;
  profilRisiko: ProfilRisiko;
  items: RekomendasiItem[];
}

export interface MateriEdukasi {
  idMateri: string;
  topik: string;
  ringkasan: string;
  isi: string[];
  ikon: string;
}

export type FilterLaporan = "Verifikasi" | "Rekomendasi" | "Semua";
export type FormatLaporan = "PDF" | "Excel";
