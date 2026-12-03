"use server";

import { requireRole } from "@/lib/auth";
import { catatAudit, simpanLaporan } from "@/lib/repositori";
import type {
  FilterLaporan,
  FormatLaporan,
  HasilAksi,
} from "@/lib/types";

export async function catatLaporanAction(input: {
  periodeAwal: string | null;
  periodeAkhir: string | null;
  filter: FilterLaporan;
  format: FormatLaporan;
}): Promise<HasilAksi> {
  const pengguna = await requireRole(["Pengguna"]);

  const filter: FilterLaporan = ["Verifikasi", "Rekomendasi", "Semua"].includes(
    input.filter,
  )
    ? input.filter
    : "Semua";
  const format: FormatLaporan = input.format === "PDF" ? "PDF" : "Excel";

  await simpanLaporan({
    idPengguna: pengguna.idPengguna,
    periodeAwal: input.periodeAwal || null,
    periodeAkhir: input.periodeAkhir || null,
    filter,
    format,
  });

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "ekspor_laporan",
    entitas: "laporan",
    detail: {
      periodeAwal: input.periodeAwal,
      periodeAkhir: input.periodeAkhir,
      filter,
      format,
    },
  });

  return { ok: true, pesan: "Riwayat ekspor laporan tercatat." };
}
