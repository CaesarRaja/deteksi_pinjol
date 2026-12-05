// Domain types derived from the PRD class diagram (11 classes).

export type StatusVerifikasi = "Belum Terverifikasi" | "Terverifikasi";
export type StatusLegal =
  | "Legal"
  | "Ilegal"
  | "Tidak Terdaftar"
  | "Menunggu Verifikasi";
/** Status izin yang boleh dimiliki data penyelenggara. */
export type StatusLegalPenyelenggara =
  | "Legal"
  | "Ilegal"
  | "Menunggu Verifikasi";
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
  statusLegal: StatusLegalPenyelenggara;
  /** Akun peran Penyelenggara pemilik data ini (null untuk data milik OJK). */
  idPemilik?: string | null;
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

export interface AuditLog {
  idAudit: string;
  idAktor: string | null;
  namaAktor: string | null;
  aksi: string;
  entitas: string;
  idEntitas: string | null;
  detail: string | null;
  tanggal: string;
}

export interface StatistikDashboard {
  penyelenggaraLegal: number;
  penyelenggaraIlegal: number;
  totalProduk: number;
  totalKriteria: number;
  totalVerifikasi: number;
  totalRekomendasi: number;
}

/** Bentuk hasil Server Action agar aman diserialisasi ke client. */
export type HasilAksi<T = undefined> =
  | { ok: true; pesan: string; data?: T }
  | { ok: false; pesan: string; data?: T };
