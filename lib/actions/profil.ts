"use server";

import { revalidatePath } from "next/cache";
import { requireRole, requireUser } from "@/lib/auth";
import {
  catatAudit,
  simpanProfil,
  ubahStatusVerifikasi,
} from "@/lib/repositori";
import type { HasilAksi, ProfilPinjaman } from "@/lib/types";
import { bersihkanTeks, keAngka, validasiProfil } from "@/lib/validasi";

export async function verifikasiIdentitasAction(input: {
  email: string;
  noPonsel: string;
}): Promise<HasilAksi> {
  const pengguna = await requireUser();

  const email = bersihkanTeks(input.email).toLowerCase();
  const noPonsel = bersihkanTeks(input.noPonsel);

  if (
    email !== pengguna.email.toLowerCase() ||
    noPonsel !== pengguna.noPonsel
  ) {
    await catatAudit({
      idAktor: pengguna.idPengguna,
      aksi: "verifikasi_identitas_gagal",
      entitas: "pengguna",
      idEntitas: pengguna.idPengguna,
    });
    return {
      ok: false,
      pesan:
        "Data tidak cocok dengan akun terdaftar. Periksa kembali email dan nomor ponsel Anda.",
    };
  }

  await ubahStatusVerifikasi(pengguna.idPengguna, "Terverifikasi");
  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "verifikasi_identitas",
    entitas: "pengguna",
    idEntitas: pengguna.idPengguna,
  });

  revalidatePath("/verifikasi");
  revalidatePath("/");
  return {
    ok: true,
    pesan:
      "Identitas berhasil diverifikasi. Anda kini dapat mengisi profil dan meminta rekomendasi.",
  };
}

export async function simpanProfilAction(input: {
  penghasilan: number;
  pengeluaran: number;
  jumlahPinjaman: number;
  tenor: number;
  profilRisiko: ProfilPinjaman["profilRisiko"];
}): Promise<HasilAksi> {
  const pengguna = await requireRole(["Pengguna"]);
  if (pengguna.statusVerifikasi !== "Terverifikasi") {
    return {
      ok: false,
      pesan: "Verifikasi identitas (UC-01) diperlukan sebelum menyimpan profil.",
    };
  }

  const profil: ProfilPinjaman = {
    idPengguna: pengguna.idPengguna,
    penghasilan: keAngka(input.penghasilan),
    pengeluaran: keAngka(input.pengeluaran),
    jumlahPinjaman: keAngka(input.jumlahPinjaman),
    tenor: keAngka(input.tenor),
    profilRisiko: input.profilRisiko,
  };

  const galat = validasiProfil(profil);
  if (galat) return { ok: false, pesan: galat };

  await simpanProfil(profil);
  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "simpan_profil",
    entitas: "profil_pinjaman",
    idEntitas: pengguna.idPengguna,
    detail: {
      penghasilan: profil.penghasilan,
      pengeluaran: profil.pengeluaran,
      jumlahPinjaman: profil.jumlahPinjaman,
      tenor: profil.tenor,
      profilRisiko: profil.profilRisiko,
    },
  });

  revalidatePath("/profil");
  revalidatePath("/");
  revalidatePath("/rekomendasi");
  return { ok: true, pesan: "Profil dan kebutuhan pinjaman berhasil disimpan." };
}
