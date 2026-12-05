"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import {
  ambilPenyelenggaraById,
  ambilProdukById,
  catatAudit,
  simpanKriteria,
  simpanPenyelenggara,
  simpanProduk,
  ubahStatusPenyelenggara,
} from "@/lib/repositori";
import type {
  HasilAksi,
  Kriteria,
  Penyelenggara,
  ProdukPinjaman,
  StatusLegalPenyelenggara,
} from "@/lib/types";
import {
  bersihkanTeks,
  keAngka,
  validasiKriteria,
  validasiPenyelenggara,
  validasiProduk,
} from "@/lib/validasi";

function segarkanHalamanAdmin(): void {
  revalidatePath("/admin/penyelenggara");
  revalidatePath("/admin/produk");
  revalidatePath("/admin/kriteria");
  revalidatePath("/admin/izin-dicabut");
  revalidatePath("/admin/audit");
  revalidatePath("/legalitas");
  revalidatePath("/rekomendasi");
  revalidatePath("/");
}

export async function simpanPenyelenggaraAction(input: {
  idPenyelenggara?: string | null;
  nama: string;
  namaAplikasi: string;
  nomorIzin: string;
  statusLegal: StatusLegalPenyelenggara;
}): Promise<HasilAksi<Penyelenggara>> {
  const pengguna = await requireRole(["OJK", "Penyelenggara"]);

  const nama = bersihkanTeks(input.nama);
  const namaAplikasi = bersihkanTeks(input.namaAplikasi) || nama;
  const nomorIzin = bersihkanTeks(input.nomorIzin);
  const galat = validasiPenyelenggara({ nama, namaAplikasi, nomorIzin });
  if (galat) return { ok: false, pesan: galat };

  // OJK boleh menetapkan status; penyelenggara baru wajib menunggu persetujuan.
  let statusLegal: StatusLegalPenyelenggara =
    input.statusLegal === "Ilegal"
      ? "Ilegal"
      : input.statusLegal === "Menunggu Verifikasi"
        ? "Menunggu Verifikasi"
        : "Legal";
  let idPemilik: string | null = null;
  let menungguVerifikasiUlang = false;

  if (pengguna.peran === "Penyelenggara") {
    idPemilik = pengguna.idPengguna;
    if (input.idPenyelenggara) {
      const lama = await ambilPenyelenggaraById(input.idPenyelenggara);
      if (!lama || lama.idPemilik !== pengguna.idPengguna) {
        return {
          ok: false,
          pesan: "Anda hanya dapat mengubah data penyelenggara milik Anda.",
        };
      }
      // Hanya OJK yang boleh mengubah status izin. Perubahan nomor izin
      // membatalkan verifikasi lama dan wajib ditinjau ulang OJK.
      if (lama.nomorIzin.toLowerCase() !== nomorIzin.toLowerCase()) {
        statusLegal = "Menunggu Verifikasi";
        menungguVerifikasiUlang = true;
      } else {
        statusLegal = lama.statusLegal;
      }
    } else {
      // Penyelenggara baru tidak boleh langsung mengklaim berizin OJK.
      statusLegal = "Menunggu Verifikasi";
    }
  }

  try {
    const hasil = await simpanPenyelenggara({
      idPenyelenggara: input.idPenyelenggara || null,
      nama,
      namaAplikasi,
      nomorIzin,
      statusLegal,
      idPemilik,
    });

    await catatAudit({
      idAktor: pengguna.idPengguna,
      aksi: input.idPenyelenggara ? "ubah_penyelenggara" : "tambah_penyelenggara",
      entitas: "penyelenggara",
      idEntitas: hasil.idPenyelenggara,
      detail: { nama, nomorIzin, statusLegal },
    });

    segarkanHalamanAdmin();
    return {
      ok: true,
      pesan: input.idPenyelenggara
        ? menungguVerifikasiUlang
          ? "Nomor izin berubah. Data akan tampil kembali setelah diverifikasi ulang OJK."
          : "Data penyelenggara berhasil diperbarui."
        : statusLegal === "Menunggu Verifikasi"
          ? "Penyelenggara baru didaftarkan dan menunggu verifikasi OJK sebelum tampil di rekomendasi."
          : "Penyelenggara baru berhasil ditambahkan.",
      data: hasil,
    };
  } catch {
    return {
      ok: false,
      pesan:
        "Penyimpanan gagal. Pastikan nomor izin OJK belum dipakai penyelenggara lain.",
    };
  }
}

export async function nonaktifkanPenyelenggaraAction(
  id: string,
): Promise<HasilAksi> {
  const pengguna = await requireRole(["OJK"]);
  const berhasil = await ubahStatusPenyelenggara(id, "Ilegal");
  if (!berhasil) return { ok: false, pesan: "Data penyelenggara tidak ditemukan." };

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "cabut_izin",
    entitas: "penyelenggara",
    idEntitas: id,
  });
  segarkanHalamanAdmin();
  return {
    ok: true,
    pesan: "Izin penyelenggara dicabut. Produknya otomatis keluar dari rekomendasi.",
  };
}

export async function aktifkanPenyelenggaraAction(
  id: string,
): Promise<HasilAksi> {
  const pengguna = await requireRole(["OJK"]);
  const berhasil = await ubahStatusPenyelenggara(id, "Legal");
  if (!berhasil) return { ok: false, pesan: "Data penyelenggara tidak ditemukan." };

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "aktifkan_izin",
    entitas: "penyelenggara",
    idEntitas: id,
  });
  segarkanHalamanAdmin();
  return { ok: true, pesan: "Status penyelenggara dikembalikan menjadi Legal." };
}

export async function simpanProdukAction(input: {
  idProduk?: string | null;
  idPenyelenggara: string;
  namaProduk: string;
  bunga: number;
  biaya: number;
  tenorMaks: number;
  plafon: number;
}): Promise<HasilAksi<ProdukPinjaman>> {
  const pengguna = await requireRole(["OJK", "Penyelenggara"]);

  const produk = {
    idPenyelenggara: bersihkanTeks(input.idPenyelenggara),
    namaProduk: bersihkanTeks(input.namaProduk),
    bunga: keAngka(input.bunga),
    biaya: keAngka(input.biaya),
    tenorMaks: keAngka(input.tenorMaks),
    plafon: keAngka(input.plafon),
  };

  const galat = validasiProduk(produk);
  if (galat) return { ok: false, pesan: galat };

  const penyelenggara = await ambilPenyelenggaraById(produk.idPenyelenggara);
  if (!penyelenggara) {
    return { ok: false, pesan: "Penyelenggara tidak ditemukan." };
  }

  if (pengguna.peran === "Penyelenggara") {
    if (penyelenggara.idPemilik !== pengguna.idPengguna) {
      return {
        ok: false,
        pesan: "Anda hanya dapat menambah produk untuk penyelenggara milik Anda.",
      };
    }
    if (input.idProduk) {
      const lama = await ambilProdukById(input.idProduk);
      const pemilikLama = lama
        ? await ambilPenyelenggaraById(lama.idPenyelenggara)
        : null;
      if (!lama || pemilikLama?.idPemilik !== pengguna.idPengguna) {
        return {
          ok: false,
          pesan: "Anda hanya dapat mengubah produk milik Anda.",
        };
      }
    }
  }

  const hasil = await simpanProduk({
    idProduk: input.idProduk || null,
    ...produk,
  });

  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: input.idProduk ? "ubah_produk" : "tambah_produk",
    entitas: "produk_pinjaman",
    idEntitas: hasil.idProduk,
    detail: { nama: hasil.namaProduk, idPenyelenggara: hasil.idPenyelenggara },
  });

  segarkanHalamanAdmin();
  return {
    ok: true,
    pesan: input.idProduk
      ? "Produk pinjaman berhasil diperbarui."
      : "Produk pinjaman berhasil ditambahkan.",
    data: hasil,
  };
}

export async function simpanKriteriaAction(
  list: Kriteria[],
): Promise<HasilAksi<Kriteria[]>> {
  const pengguna = await requireRole(["OJK"]);

  const kriteria = (Array.isArray(list) ? list : []).map((k) => ({
    idKriteria: bersihkanTeks(k.idKriteria),
    nama: bersihkanTeks(k.nama),
    bobot: keAngka(k.bobot),
    arah: k.arah === "benefit" ? ("benefit" as const) : ("cost" as const),
  }));

  const galat = validasiKriteria(kriteria);
  if (galat) return { ok: false, pesan: galat };

  await simpanKriteria(kriteria);
  await catatAudit({
    idAktor: pengguna.idPengguna,
    aksi: "perbarui_kriteria",
    entitas: "kriteria",
    detail: { kriteria },
  });

  segarkanHalamanAdmin();
  return {
    ok: true,
    pesan: "Kriteria dan bobot berhasil diperbarui sesuai ketentuan OJK.",
    data: kriteria,
  };
}
