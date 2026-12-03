"use server";

import { revalidatePath } from "next/cache";
import { requireTerverifikasi } from "@/lib/auth";
import {
  ambilKriteria,
  ambilPenyelenggara,
  ambilProduk,
  ambilProfil,
  catatAudit,
  simpanHasilRekomendasi,
} from "@/lib/repositori";
import { hitungRekomendasi } from "@/lib/logic";
import { hariIni } from "@/lib/format";
import type {
  HasilAksi,
  Kriteria,
  RekomendasiItem,
} from "@/lib/types";

export async function hitungRekomendasiAction(): Promise<
  HasilAksi<{ items: RekomendasiItem[]; bobot: Kriteria[] }>
> {
  const pengguna = await requireTerverifikasi();

  const profil = await ambilProfil(pengguna.idPengguna);
  if (!profil) {
    return {
      ok: false,
      pesan:
        "Profil dan kebutuhan pinjaman belum tersimpan. Lengkapi profil terlebih dahulu.",
    };
  }

  const [produk, penyelenggara, kriteria] = await Promise.all([
    ambilProduk(),
    ambilPenyelenggara(),
    ambilKriteria(),
  ]);

  const { items, bobot } = hitungRekomendasi(
    profil,
    produk,
    penyelenggara,
    kriteria,
  );

  if (items.length === 0) {
    return {
      ok: true,
      pesan:
        "Belum ada produk dari penyelenggara berstatus Legal yang tersedia saat ini.",
      data: { items, bobot },
    };
  }

  const idRiwayat = await simpanHasilRekomendasi({
    idPengguna: pengguna.idPengguna,
    tanggal: hariIni(),
    jumlahPinjaman: profil.jumlahPinjaman,
    tenor: profil.tenor,
    profilRisiko: profil.profilRisiko,
    items,
  });

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "minta_rekomendasi",
    entitas: "hasil_rekomendasi",
    idEntitas: idRiwayat,
    detail: { jumlahProduk: items.length, profilRisiko: profil.profilRisiko },
  });

  revalidatePath("/rekomendasi");
  revalidatePath("/laporan");
  revalidatePath("/");

  return {
    ok: true,
    pesan: `${items.length} produk pinjaman legal berhasil diperingkatkan.`,
    data: { items, bobot },
  };
}
