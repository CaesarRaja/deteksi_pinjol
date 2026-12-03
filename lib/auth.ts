import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { execute, queryOne } from "./db";
import type { Pengguna, Peran, StatusVerifikasi } from "./types";

export const NAMA_COOKIE_SESI = "pinjollegal_sesi";
const UMUR_SESI_HARI = 7;

type BarisPengguna = {
  id_pengguna: number;
  nama: string;
  email: string;
  no_ponsel: string;
  status_verifikasi: StatusVerifikasi;
  peran: Peran;
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function hashSandi(kataSandi: string): Promise<string> {
  return bcrypt.hash(kataSandi, 10);
}

export function cekSandi(kataSandi: string, hash: string): Promise<boolean> {
  return bcrypt.compare(kataSandi, hash);
}

export function kePengguna(row: BarisPengguna): Pengguna {
  return {
    idPengguna: String(row.id_pengguna),
    nama: row.nama,
    email: row.email,
    noPonsel: row.no_ponsel,
    statusVerifikasi: row.status_verifikasi,
    peran: row.peran,
  };
}

export async function buatSesi(idPengguna: number): Promise<void> {
  const token = randomBytes(32).toString("hex");
  const kedaluwarsa = new Date(
    Date.now() + UMUR_SESI_HARI * 24 * 60 * 60 * 1000,
  );

  await execute(
    "INSERT INTO sesi (id_pengguna, token_hash, expires_at) VALUES (?, ?, ?)",
    [idPengguna, hashToken(token), kedaluwarsa],
  );

  (await cookies()).set(NAMA_COOKIE_SESI, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: kedaluwarsa,
  });
}

export async function hapusSesi(): Promise<void> {
  const store = await cookies();
  const token = store.get(NAMA_COOKIE_SESI)?.value;
  if (token) {
    await execute("DELETE FROM sesi WHERE token_hash = ?", [hashToken(token)]);
  }
  store.delete(NAMA_COOKIE_SESI);
}

/** Membaca sesi dari cookie lalu memuat pengguna. Null bila tidak valid. */
export async function penggunaSaatIni(): Promise<Pengguna | null> {
  const token = (await cookies()).get(NAMA_COOKIE_SESI)?.value;
  if (!token) return null;

  const row = await queryOne<BarisPengguna>(
    `SELECT p.id_pengguna, p.nama, p.email, p.no_ponsel, p.status_verifikasi, p.peran
       FROM sesi s
       JOIN pengguna p ON p.id_pengguna = s.id_pengguna
      WHERE s.token_hash = ? AND s.expires_at > NOW()
      LIMIT 1`,
    [hashToken(token)],
  );

  return row ? kePengguna(row) : null;
}

export async function requireUser(): Promise<Pengguna> {
  const pengguna = await penggunaSaatIni();
  if (!pengguna) redirect("/login");
  return pengguna;
}

export async function requireRole(peran: Peran[]): Promise<Pengguna> {
  const pengguna = await requireUser();
  if (!peran.includes(pengguna.peran)) redirect("/beranda");
  return pengguna;
}

export async function requireTerverifikasi(): Promise<Pengguna> {
  const pengguna = await requireUser();
  if (pengguna.statusVerifikasi !== "Terverifikasi") redirect("/verifikasi");
  return pengguna;
}
