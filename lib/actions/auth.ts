"use server";

import { redirect } from "next/navigation";
import {
  buatSesi,
  cekSandi,
  hapusSesi,
  hashSandi,
} from "@/lib/auth";
import {
  buatPengguna,
  cariPenggunaUntukLogin,
  catatAudit,
} from "@/lib/repositori";
import type { HasilAksi, Peran } from "@/lib/types";
import {
  bersihkanTeks,
  POLA_PONSEL,
  validasiKredensial,
} from "@/lib/validasi";

export async function daftarAction(input: {
  nama: string;
  email: string;
  noPonsel: string;
  kataSandi: string;
  peran: "Pengguna" | "Penyelenggara";
}): Promise<HasilAksi> {
  const nama = bersihkanTeks(input.nama);
  const email = bersihkanTeks(input.email).toLowerCase();
  const noPonsel = bersihkanTeks(input.noPonsel);
  const kataSandi = String(input.kataSandi ?? "");
  const peran: Peran = input.peran === "Penyelenggara" ? "Penyelenggara" : "Pengguna";

  if (nama.length < 2) return { ok: false, pesan: "Nama wajib diisi." };
  const galatKredensial = validasiKredensial({ email, kataSandi });
  if (galatKredensial) return { ok: false, pesan: galatKredensial };
  if (!POLA_PONSEL.test(noPonsel)) {
    return {
      ok: false,
      pesan: "Nomor ponsel harus diawali 08 dan terdiri dari 10–14 digit.",
    };
  }

  const sudahAda = await cariPenggunaUntukLogin(email);
  if (sudahAda) {
    return { ok: false, pesan: "Email tersebut sudah terdaftar." };
  }

  const passwordHash = await hashSandi(kataSandi);
  let dibuat: Awaited<ReturnType<typeof buatPengguna>>;
  try {
    dibuat = await buatPengguna({
      nama,
      email,
      noPonsel,
      passwordHash,
      peran,
      statusVerifikasi:
        peran === "Pengguna" ? "Belum Terverifikasi" : "Terverifikasi",
    });
  } catch {
    return { ok: false, pesan: "Pendaftaran gagal. Coba gunakan email lain." };
  }

  await catatAudit({
    idAktor: String(dibuat.idNumerik),
    aksi: "daftar",
    entitas: "pengguna",
    idEntitas: String(dibuat.idNumerik),
    detail: { peran },
  });

  await buatSesi(dibuat.idNumerik);
  redirect("/beranda");
}

export async function masukAction(input: {
  email: string;
  kataSandi: string;
}): Promise<HasilAksi> {
  const email = bersihkanTeks(input.email).toLowerCase();
  const kataSandi = String(input.kataSandi ?? "");

  if (!email || !kataSandi) {
    return { ok: false, pesan: "Email dan kata sandi wajib diisi." };
  }

  const ditemukan = await cariPenggunaUntukLogin(email);
  if (!ditemukan) {
    return { ok: false, pesan: "Email atau kata sandi salah." };
  }

  const cocok = await cekSandi(kataSandi, ditemukan.passwordHash);
  if (!cocok) {
    return { ok: false, pesan: "Email atau kata sandi salah." };
  }

  await buatSesi(ditemukan.idNumerik);
  await catatAudit({
    idAktor: String(ditemukan.idNumerik),
    aksi: "masuk",
    entitas: "pengguna",
    idEntitas: String(ditemukan.idNumerik),
  });

  redirect("/beranda");
}

export async function keluarAction(): Promise<void> {
  await hapusSesi();
  redirect("/login");
}
