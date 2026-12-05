import type { Kriteria, ProfilPinjaman } from "./types";

export const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const POLA_PONSEL = /^08\d{8,12}$/;

export const bersihkanTeks = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

/**
 * Mengubah input angka yang mungkin berformat Indonesia menjadi number.
 * Contoh: "Rp 1.000.000" -> 1000000, "12,5" -> 12.5, "12.5" -> 12.5.
 */
export const keAngka = (value: unknown): number => {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value !== "string") return 0;

  let teks = value.trim().replace(/[^\d.,-]/g, "");
  if (!teks) return 0;

  const negatif = teks.startsWith("-");
  teks = teks.replace(/-/g, "");

  const adaTitik = teks.includes(".");
  const adaKoma = teks.includes(",");

  if (adaTitik && adaKoma) {
    // Pemisah desimal adalah tanda yang muncul paling akhir.
    if (teks.lastIndexOf(",") > teks.lastIndexOf(".")) {
      teks = teks.replace(/\./g, "").replace(/,/g, ".");
    } else {
      teks = teks.replace(/,/g, "");
    }
  } else if (adaKoma) {
    const bagian = teks.split(",");
    const ribuan =
      bagian.length > 2 ||
      (bagian.length === 2 && bagian[1].length === 3 && bagian[0].length > 0);
    teks = ribuan ? teks.replace(/,/g, "") : teks.replace(/,/g, ".");
  } else if (adaTitik) {
    const bagian = teks.split(".");
    const ribuan =
      bagian.length > 2 ||
      (bagian.length === 2 && bagian[1].length === 3 && bagian[0].length > 0);
    teks = ribuan ? bagian.join("") : teks;
  }

  const angka = Number(teks);
  if (!Number.isFinite(angka)) return 0;
  return negatif ? -angka : angka;
};

export function validasiKredensial(input: {
  email: string;
  kataSandi: string;
}): string | null {
  if (!POLA_EMAIL.test(input.email.trim())) {
    return "Alamat email tidak valid.";
  }
  if (input.kataSandi.length < 8) {
    return "Kata sandi minimal 8 karakter.";
  }
  return null;
}

export function validasiProfil(profil: ProfilPinjaman): string | null {
  const { penghasilan, pengeluaran, jumlahPinjaman, tenor } = profil;
  if (penghasilan < 100_000) {
    return "Penghasilan minimal Rp100.000 per bulan.";
  }
  if (pengeluaran < 0) return "Pengeluaran tidak boleh negatif.";
  if (pengeluaran >= penghasilan) {
    return "Pengeluaran harus lebih kecil dari penghasilan.";
  }
  if (jumlahPinjaman < 100_000) {
    return "Jumlah pinjaman minimal Rp100.000.";
  }
  if (tenor < 1 || tenor > 36) {
    return "Tenor harus antara 1 sampai 36 bulan.";
  }
  if (!["Rendah", "Sedang", "Tinggi"].includes(profil.profilRisiko)) {
    return "Profil risiko tidak valid.";
  }
  return null;
}

export function validasiPenyelenggara(input: {
  nama: string;
  namaAplikasi: string;
  nomorIzin: string;
}): string | null {
  if (!input.nama) return "Nama penyelenggara wajib diisi.";
  if (!input.namaAplikasi) return "Nama aplikasi wajib diisi.";
  if (!input.nomorIzin) return "Nomor izin OJK wajib diisi.";
  if (input.nomorIzin.length > 60) return "Nomor izin terlalu panjang.";
  if (!/[0-9]/.test(input.nomorIzin)) {
    return "Nomor izin OJK harus memuat angka.";
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9 ./_-]*$/.test(input.nomorIzin)) {
    return "Format nomor izin OJK tidak valid.";
  }
  return null;
}

export function validasiProduk(input: {
  idPenyelenggara: string;
  namaProduk: string;
  bunga: number;
  biaya: number;
  tenorMaks: number;
  plafon: number;
}): string | null {
  if (!input.idPenyelenggara) return "Penyelenggara wajib dipilih.";
  if (!input.namaProduk) return "Nama produk wajib diisi.";
  if (input.bunga < 0 || input.bunga > 100) {
    return "Bunga harus antara 0 sampai 100 persen.";
  }
  if (input.biaya < 0) return "Biaya tidak boleh negatif.";
  if (input.tenorMaks < 1 || input.tenorMaks > 60) {
    return "Tenor maksimal harus antara 1 sampai 60 bulan.";
  }
  if (input.plafon <= 0) return "Plafon harus lebih dari nol.";
  return null;
}

export function validasiKriteria(list: Kriteria[]): string | null {
  if (list.length === 0) return "Kriteria tidak boleh kosong.";
  for (const k of list) {
    if (!k.nama.trim()) return "Nama kriteria wajib diisi.";
    if (k.bobot < 0 || k.bobot > 100) {
      return `Bobot ${k.nama} harus antara 0 sampai 100.`;
    }
  }
  const total = list.reduce((jumlah, k) => jumlah + Number(k.bobot), 0);
  if (Math.abs(total - 100) > 0.001) {
    return `Total bobot harus 100%. Saat ini ${total}%.`;
  }
  return null;
}
