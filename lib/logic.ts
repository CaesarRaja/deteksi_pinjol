// Business logic from PRD section 6 (FR-04..FR-10) and 7 (Aturan Bisnis).
// Semua fungsi murni: data referensi (penyelenggara, produk, kriteria, izin)
// dikirim sebagai argumen oleh Data Access Layer agar perubahan admin langsung
// memengaruhi hasil verifikasi/rekomendasi.

import type {
  Kriteria,
  Penyelenggara,
  ProdukPinjaman,
  ProfilPinjaman,
  ProfilRisiko,
  RekomendasiItem,
  StatusLegal,
} from "./types";

export type HasilVerifikasiHitung = {
  statusLegal: StatusLegal;
  izinMencurigakan: string[];
  peringatan: string;
  idPenyelenggara: string | null;
};

function cocokPenyelenggara(p: Penyelenggara, query: string): boolean {
  if (!query) return false;
  return (
    p.nama.toLowerCase().includes(query) ||
    p.namaAplikasi.toLowerCase().includes(query) ||
    query.includes(p.namaAplikasi.toLowerCase())
  );
}

/** UC-11 + UC-12 + UC-13 + UC-15: cari penyelenggara, cek izin, susun peringatan. */
export function hitungVerifikasi(
  namaDimasukkan: string,
  daftarIzinDiminta: string[],
  penyelenggara: Penyelenggara[],
  daftarIzinDiperbolehkan: string[],
): HasilVerifikasiHitung {
  const query = namaDimasukkan.trim().toLowerCase();
  const ditemukan = penyelenggara.find((p) => cocokPenyelenggara(p, query));

  let statusLegal: StatusLegal;
  if (!ditemukan) {
    statusLegal = "Tidak Terdaftar";
  } else if (ditemukan.statusLegal === "Ilegal") {
    statusLegal = "Ilegal"; // izin dicabut (UC-09)
  } else {
    statusLegal = "Legal";
  }

  // UC-15: hanya berjalan bila pengguna memasukkan daftar izin.
  const izinDiperbolehkan = new Set(
    daftarIzinDiperbolehkan.map((i) => i.toUpperCase()),
  );
  const izinMencurigakan = daftarIzinDiminta.filter(
    (izin) => !izinDiperbolehkan.has(izin.trim().toUpperCase()),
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
    statusLegal,
    izinMencurigakan,
    peringatan,
    idPenyelenggara: ditemukan?.idPenyelenggara ?? null,
  };
}

/** Bobot mengikuti profil risiko (PRD FR-10 langkah 3). */
export function bobotUntukProfil(
  profil: ProfilRisiko,
  kriteria: Kriteria[],
): Kriteria[] {
  const faktor: Record<ProfilRisiko, Record<string, number>> = {
    Rendah: { Bunga: 1.4, Biaya: 1.4, Tenor: 0.7, Plafon: 0.5 },
    Sedang: { Bunga: 1, Biaya: 1, Tenor: 1, Plafon: 1 },
    Tinggi: { Bunga: 0.6, Biaya: 0.6, Tenor: 1.5, Plafon: 1.8 },
  };

  const f = faktor[profil];
  const disesuaikan = kriteria.map((k) => ({
    ...k,
    bobot: k.bobot * (f[k.nama] ?? 1),
  }));
  const total = disesuaikan.reduce((s, k) => s + k.bobot, 0);
  if (total <= 0) return kriteria;
  return disesuaikan.map((k) => ({ ...k, bobot: (k.bobot / total) * 100 }));
}

/**
 * UC-14: SAW (Simple Additive Weighting).
 * - Hanya produk dari penyelenggara berstatus Legal (Aturan Bisnis #2).
 * - Bunga & biaya = cost (min), tenor & plafon = benefit (max).
 * - Nilai akhir 0..100, diskalakan dari bobot yang sudah dinormalisasi.
 */
export function hitungRekomendasi(
  profil: ProfilPinjaman,
  produk: ProdukPinjaman[],
  penyelenggara: Penyelenggara[],
  kriteriaDasar: Kriteria[],
): { items: RekomendasiItem[]; bobot: Kriteria[] } {
  const bobot = bobotUntukProfil(profil.profilRisiko, kriteriaDasar);
  const penyelenggaraById = new Map(
    penyelenggara.map((p) => [p.idPenyelenggara, p]),
  );

  const kandidat = produk.filter((item) => {
    const p = penyelenggaraById.get(item.idPenyelenggara);
    return p?.statusLegal === "Legal";
  });

  if (kandidat.length === 0) return { items: [], bobot };

  const nilai = (k: Kriteria, item: ProdukPinjaman): number => {
    switch (k.nama) {
      case "Bunga":
        return item.bunga;
      case "Biaya":
        return item.biaya;
      case "Tenor":
        return item.tenorMaks;
      case "Plafon":
        return item.plafon;
      default:
        return 0;
    }
  };

  const hasil = kandidat.map((item) => {
    const pemilik = penyelenggaraById.get(item.idPenyelenggara)!;

    let skor = 0;
    for (const k of bobot) {
      const values = kandidat.map((p) => nilai(k, p));
      const min = Math.min(...values);
      const max = Math.max(...values);
      const actual = nilai(k, item);
      const range = max - min;
      const norm =
        range === 0
          ? 1
          : k.arah === "cost"
            ? (max - actual) / range
            : (actual - min) / range;
      skor += (k.bobot / 100) * norm;
    }

    // Kemampuan bayar: sisa penghasilan dan cicilan <= 30% penghasilan.
    const sisa = profil.penghasilan - profil.pengeluaran;
    const cicilan = Math.round(
      (item.biaya + profil.jumlahPinjaman * (item.bunga / 100)) /
        Math.max(profil.tenor, 1),
    );
    const cocok =
      sisa > 0 &&
      profil.jumlahPinjaman <= item.plafon &&
      profil.tenor <= item.tenorMaks &&
      cicilan <= profil.penghasilan * 0.3;

    const alasanParts = [
      `Penyelenggara berizin OJK (${pemilik.nomorIzin})`,
      `Bunga ${item.bunga}%`,
      `Biaya Rp${item.biaya.toLocaleString("id-ID")}`,
      `Tenor maks. ${item.tenorMaks} bulan`,
      `Plafon Rp${item.plafon.toLocaleString("id-ID")}`,
    ];
    if (cocok) {
      alasanParts.push("Sesuai kemampuan bayar dan kebutuhan Anda");
    } else if (profil.jumlahPinjaman > item.plafon) {
      alasanParts.push("Plafon di bawah jumlah pinjaman yang diminta");
    } else if (profil.tenor > item.tenorMaks) {
      alasanParts.push("Tenor melebihi tenor maksimal produk");
    } else {
      alasanParts.push("Cicilan diperkirakan melebihi 30% penghasilan");
    }

    return {
      idProduk: item.idProduk,
      namaProduk: item.namaProduk,
      namaPenyelenggara: pemilik.nama,
      nomorIzin: pemilik.nomorIzin,
      bunga: item.bunga,
      biaya: item.biaya,
      tenorMaks: item.tenorMaks,
      plafon: item.plafon,
      nilaiAkhir: Math.round(skor * 1000) / 10, // skala 0..100
      peringkat: 0,
      alasan: alasanParts.join("; ") + ".",
      cocok,
    } satisfies RekomendasiItem;
  });

  hasil.sort(
    (a, b) =>
      Number(b.cocok) - Number(a.cocok) || b.nilaiAkhir - a.nilaiAkhir,
  );
  hasil.forEach((r, i) => (r.peringkat = i + 1));

  return { items: hasil, bobot };
}
