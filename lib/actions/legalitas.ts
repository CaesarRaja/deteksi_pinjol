"use server";

import { revalidatePath } from "next/cache";
import { requireTerverifikasi } from "@/lib/auth";
import {
  ambilIzinDiperbolehkan,
  ambilPenyelenggara,
  catatAudit,
  simpanHasilVerifikasi,
} from "@/lib/repositori";
import { hitungVerifikasi } from "@/lib/logic";
import { hariIni } from "@/lib/format";
import type { HasilAksi, HasilVerifikasi } from "@/lib/types";
import { bersihkanTeks } from "@/lib/validasi";

export async function verifikasiLegalitasAction(input: {
  nama: string;
  izin: string[];
}): Promise<HasilAksi<HasilVerifikasi>> {
  const pengguna = await requireTerverifikasi();

  const nama = bersihkanTeks(input.nama);
  if (!nama) {
    return { ok: false, pesan: "Nama penyelenggara atau aplikasi wajib diisi." };
  }

  const daftarIzin = (Array.isArray(input.izin) ? input.izin : [])
    .map((izin) => bersihkanTeks(izin).toUpperCase())
    .filter(Boolean);

  const [penyelenggara, izinDiperbolehkan] = await Promise.all([
    ambilPenyelenggara(),
    ambilIzinDiperbolehkan(),
  ]);

  const hasil = hitungVerifikasi(
    nama,
    daftarIzin,
    penyelenggara,
    izinDiperbolehkan,
  );

  const tanggal = hariIni();
  const idRiwayat = await simpanHasilVerifikasi({
    idPengguna: pengguna.idPengguna,
    tanggal,
    namaAplikasi: nama,
    statusLegal: hasil.statusLegal,
    izinMencurigakan: hasil.izinMencurigakan,
    peringatan: hasil.peringatan,
    idPenyelenggara: hasil.idPenyelenggara,
  });

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "verifikasi_legalitas",
    entitas: "hasil_verifikasi",
    idEntitas: idRiwayat,
    detail: { statusLegal: hasil.statusLegal, nama },
  });

  revalidatePath("/legalitas");
  revalidatePath("/laporan");
  revalidatePath("/");

  const data: HasilVerifikasi = {
    idRiwayat,
    idPengguna: pengguna.idPengguna,
    tanggal,
    namaAplikasi: nama,
    statusLegal: hasil.statusLegal,
    izinMencurigakan: hasil.izinMencurigakan,
    peringatan: hasil.peringatan,
  };

  return {
    ok: true,
    pesan:
      hasil.statusLegal === "Legal"
        ? "Penyelenggara terdaftar dan berizin aktif OJK."
        : "Peringatan: penyelenggara tidak aman menurut data OJK.",
    data,
  };
}
