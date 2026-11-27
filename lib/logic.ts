// Business logic from PRD section 6 (FR-04..FR-10) and 7 (Aturan Bisnis).
// Pure functions — safe to call from Server Actions or client components.

import {
  daftarIzinDiperbolehkan,
  daftarPenyelenggara,
  daftarProduk,
  kriteriaAwal,
} from "./data";
import type {
  HasilVerifikasi,
  Kriteria,
  ProfilPinjaman,
  ProfilRisiko,
  RekomendasiItem,
  StatusLegal,
} from "./types";

/** UC-11 + UC-12 + UC-13 + UC-15: cari penyelenggara, cek izin, susun peringatan. */
export function verifikasiLegalitas(
  namaDimasukkan: string,
  daftarIzinDiminta: string[],
  idPengguna: string,
  tanggal: string,
  idRiwayat: string,
): HasilVerifikasi {
  const query = namaDimasukkan.trim().toLowerCase();
  const penyelenggara = daftarPenyelenggara.find(
    (p) =>
      p.nama.toLowerCase().includes(query) ||
      p.namaAplikasi.toLowerCase().includes(query) ||
      query.includes(p.namaAplikasi.toLowerCase()),
  );

  let statusLegal: StatusLegal;
  if (!penyelenggara) {
    statusLegal = "Tidak Terdaftar";
  } else if (penyelenggara.statusLegal === "Ilegal") {
    statusLegal = "Ilegal"; // izin dicabut (UC-09)
  } else {
    statusLegal = "Legal";
  }

  // UC-15: only runs when the user supplied a permission list.
  const izinMencurigakan = daftarIzinDiminta.filter(
    (izin) => !daftarIzinDiperbolehkan.includes(izin.trim().toUpperCase()),
  );

  let peringatan: string;
  if (statusLegal === "Legal") {
    peringatan =
      "Penyelenggara terdaftar dan berizin aktif OJK. Tetap periksa bunga dan biaya sebelum menyetujui pinjaman.";
  } else if (statusLegal === "Ilegal") {
    peringatan =
      "PERINGATAN: izin penyelenggara ini telah dicabut OJK. Jangan memberikan data pribadi atau mengajukan pinjaman ke aplikasi ini.";
  } else {
    peringatan =
      "PERINGATAN: penyelenggara tidak ditemukan dalam daftar resmi OJK. Jangan memberikan data pribadi kepada aplikasi ini.";
  }

  if (izinMencurigakan.length > 0) {
    peringatan += ` Izin mencurigakan terdeteksi: ${izinMencurigakan.join(", ")}. Jangan berikan akses tersebut.`;
  }

  return {
    idRiwayat,
    idPengguna,
    tanggal,
    namaAplikasi: namaDimasukkan.trim(),
    statusLegal,
    izinMencurigakan,
    peringatan,
  };
}

/** Bobot mengikuti profil risiko (PRD FR-10 langkah 3 — ditetapkan di sini). */
export function bobotUntukProfil(
  profil: ProfilRisiko,
  kriteria: Kriteria[] = kriteriaAwal,
): Kriteria[] {
  const faktor: Record<ProfilRisiko, Record<string, number>> = {
    Rendah: { Bunga: 1.4, Biaya: 1.4, Tenor: 0.7, Plafon: 0.5 },
    Sedang: { Bunga: 1, Biaya: 1, Tenor: 1, Plafon: 1 },
    Tinggi: { Bunga: 0.6, Biaya: 0.6, Tenor: 1.5, Plafon: 1.8 },
  };

  const f = faktor[profil];
  const adjusted = kriteria.map((k) => ({
    ...k,
    bobot: k.bobot * (f[k.nama] ?? 1),
  }));
  const total = adjusted.reduce((s, k) => s + k.bobot, 0);
  return adjusted.map((k) => ({ ...k, bobot: (k.bobot / total) * 100 }));
}

/**
 * UC-14: SAW (Simple Additive Weighting).
 * - Hanya produk dari penyelenggara berstatus Legal (Aturan Bisnis #2).
 * - Bunga & biaya = cost (min), tenor & plafon = benefit (max).
 * - Nilai akhir 0..100, diskalakan dari bobot yang sudah dinormalisasi.
 */
export function hitungRekomendasi(profil: ProfilPinjaman): RekomendasiItem[] {
  const kriteria = bobotUntukProfil(profil.profilRisiko);
  const penyelenggaraById = new Map(
    daftarPenyelenggara.map((p) => [p.idPenyelenggara, p]),
  );

  const kandidat = daftarProduk.filter((produk) => {
    const p = penyelenggaraById.get(produk.idPenyelenggara);
    return p?.statusLegal === "Legal";
  });

  if (kandidat.length === 0) return [];

  const nilai = (k: Kriteria, produk: (typeof kandidat)[number]): number => {
    switch (k.nama) {
      case "Bunga":
        return produk.bunga;
      case "Biaya":
        return produk.biaya;
      case "Tenor":
        return produk.tenorMaks;
      case "Plafon":
        return produk.plafon;
      default:
        return 0;
    }
  };

  const results = kandidat.map((produk) => {
    const penyelenggara = penyelenggaraById.get(produk.idPenyelenggara)!;

    // Normalisasi SAW.
    let skor = 0;
    for (const k of kriteria) {
      const values = kandidat.map((p) => nilai(k, p));
      const min = Math.min(...values);
      const max = Math.max(...values);
      const actual = nilai(k, produk);
      const range = max - min;
      const norm =
        range === 0
          ? 1
          : k.arah === "cost"
            ? (max - actual) / range
            : (actual - min) / range;
      skor += (k.bobot / 100) * norm;
    }

    // Kemampuan bayar (PRD): penghasilan - pengeluaran, cicilan <= 30% penghasilan.
    const sisa = profil.penghasilan - profil.pengeluaran;
    const cicilan = Math.round(
      (produk.biaya + (profil.jumlahPinjaman * (produk.bunga / 100))) /
        Math.max(profil.tenor, 1),
    );
    const cocok =
      sisa > 0 &&
      profil.jumlahPinjaman <= produk.plafon &&
      profil.tenor <= produk.tenorMaks &&
      cicilan <= profil.penghasilan * 0.3;

    const alasanParts = [
      `Penyelenggara berizin OJK (${penyelenggara.nomorIzin})`,
      `Bunga ${produk.bunga}%`,
      `Biaya Rp${produk.biaya.toLocaleString("id-ID")}`,
      `Tenor maks. ${produk.tenorMaks} bulan`,
      `Plafon Rp${produk.plafon.toLocaleString("id-ID")}`,
    ];
    if (cocok) {
      alasanParts.push("Sesuai kemampuan bayar dan kebutuhan Anda");
    } else {
      if (profil.jumlahPinjaman > produk.plafon)
        alasanParts.push("Plafon di bawah jumlah pinjaman yang diminta");
      else if (profil.tenor > produk.tenorMaks)
        alasanParts.push("Tenor melebihi tenor maksimal produk");
      else
        alasanParts.push("Cicilan diperkirakan melebihi 30% penghasilan");
    }

    return {
      idProduk: produk.idProduk,
      namaProduk: produk.namaProduk,
      namaPenyelenggara: penyelenggara.nama,
      nomorIzin: penyelenggara.nomorIzin,
      bunga: produk.bunga,
      biaya: produk.biaya,
      tenorMaks: produk.tenorMaks,
      plafon: produk.plafon,
      nilaiAkhir: Math.round(skor * 1000) / 10, // 9(3) skala 0..100
      peringkat: 0,
      alasan: alasanParts.join("; ") + ".",
      cocok,
    };
  });

  // Prioritaskan yang cocok, lalu urutkan menurun berdasarkan nilai akhir.
  results.sort(
    (a, b) =>
      Number(b.cocok) - Number(a.cocok) || b.nilaiAkhir - a.nilaiAkhir,
  );
  results.forEach((r, i) => (r.peringkat = i + 1));

  return results;
}
