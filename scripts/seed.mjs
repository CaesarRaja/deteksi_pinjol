// Seed data awal untuk PinjolLegal.
// Jalankan: node --env-file=.env.local scripts/seed.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "db", "seed-data.json"), "utf8"),
);

const koneksi = await mysql.createConnection({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "deteksi_pinjol",
  charset: "utf8mb4",
});

async function upsertAkun(akun) {
  const hash = await bcrypt.hash(akun.kataSandi, 10);
  await koneksi.execute(
    `INSERT INTO pengguna (nama, email, no_ponsel, password_hash, status_verifikasi, peran)
     VALUES (?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       nama = VALUES(nama),
       no_ponsel = VALUES(no_ponsel),
       password_hash = VALUES(password_hash),
       status_verifikasi = VALUES(status_verifikasi),
       peran = VALUES(peran)`,
    [
      akun.nama,
      akun.email,
      akun.noPonsel,
      hash,
      akun.statusVerifikasi,
      akun.peran,
    ],
  );
  const [rows] = await koneksi.execute(
    "SELECT id_pengguna FROM pengguna WHERE email = ? LIMIT 1",
    [akun.email],
  );
  return { ...akun, idPengguna: Number(rows[0].id_pengguna) };
}

async function main() {
  console.log("→ Mengisi akun demo...");
  const akun = {};
  for (const a of data.akunDemo) {
    akun[a.email] = await upsertAkun(a);
    console.log(`  ✓ ${a.peran}: ${a.email}`);
  }

  console.log("→ Mengisi penyelenggara...");
  for (const p of data.penyelenggara) {
    await koneksi.execute(
      `INSERT INTO penyelenggara (id_penyelenggara, nama, nama_aplikasi, nomor_izin, status_legal)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         nama = VALUES(nama),
         nama_aplikasi = VALUES(nama_aplikasi),
         nomor_izin = VALUES(nomor_izin),
         status_legal = VALUES(status_legal)`,
      [p.idPenyelenggara, p.nama, p.namaAplikasi, p.nomorIzin, p.statusLegal],
    );
    if (p.pemilikEmail && akun[p.pemilikEmail]) {
      await koneksi.execute(
        "UPDATE penyelenggara SET id_pemilik = ? WHERE id_penyelenggara = ?",
        [akun[p.pemilikEmail].idPengguna, p.idPenyelenggara],
      );
    }
  }
  console.log(`  ✓ ${data.penyelenggara.length} penyelenggara`);

  console.log("→ Mengisi produk pinjaman...");
  for (const p of data.produk) {
    await koneksi.execute(
      `INSERT INTO produk_pinjaman
        (id_produk, id_penyelenggara, nama_produk, bunga, biaya, tenor_maks, plafon)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         id_penyelenggara = VALUES(id_penyelenggara),
         nama_produk = VALUES(nama_produk),
         bunga = VALUES(bunga),
         biaya = VALUES(biaya),
         tenor_maks = VALUES(tenor_maks),
         plafon = VALUES(plafon)`,
      [
        p.idProduk,
        p.idPenyelenggara,
        p.namaProduk,
        p.bunga,
        p.biaya,
        p.tenorMaks,
        p.plafon,
      ],
    );
  }
  console.log(`  ✓ ${data.produk.length} produk`);

  console.log("→ Mengisi kriteria...");
  for (const k of data.kriteria) {
    await koneksi.execute(
      `INSERT INTO kriteria (id_kriteria, nama, bobot, arah)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         nama = VALUES(nama), bobot = VALUES(bobot), arah = VALUES(arah)`,
      [k.idKriteria, k.nama, k.bobot, k.arah],
    );
  }
  console.log(`  ✓ ${data.kriteria.length} kriteria`);

  console.log("→ Mengisi izin diperbolehkan...");
  for (const izin of data.izinDiperbolehkan) {
    await koneksi.execute(
      "INSERT INTO izin_diperbolehkan (nama_izin) VALUES (?) ON DUPLICATE KEY UPDATE nama_izin = VALUES(nama_izin)",
      [izin],
    );
  }
  console.log(`  ✓ ${data.izinDiperbolehkan.length} izin`);

  console.log("→ Mengisi materi edukasi...");
  for (const m of data.materiEdukasi) {
    await koneksi.execute(
      `INSERT INTO materi_edukasi (id_materi, topik, ringkasan, isi, ikon)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         topik = VALUES(topik),
         ringkasan = VALUES(ringkasan),
         isi = VALUES(isi),
         ikon = VALUES(ikon)`,
      [m.idMateri, m.topik, m.ringkasan, JSON.stringify(m.isi), m.ikon],
    );
  }
  console.log(`  ✓ ${data.materiEdukasi.length} materi`);

  console.log("\nSeed selesai. Akun demo:");
  for (const a of data.akunDemo) {
    console.log(`  ${a.peran.padEnd(14)} ${a.email} / ${a.kataSandi}`);
  }
}

try {
  await main();
} finally {
  await koneksi.end();
}
