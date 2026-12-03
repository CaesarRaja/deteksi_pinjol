// Membuat database + tabel dari db/schema.sql.
// Jalankan: node --env-file=.env.local scripts/schema.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sql = fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf8");

const namaDb = process.env.DB_NAME ?? "deteksi_pinjol";
if (!/^[A-Za-z0-9_]+$/.test(namaDb)) {
  throw new Error(
    `DB_NAME "${namaDb}" tidak valid. Gunakan huruf, angka, atau garis bawah.`,
  );
}

const koneksi = await mysql.createConnection({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  multipleStatements: true,
  charset: "utf8mb4",
});

try {
  await koneksi.query(
    `CREATE DATABASE IF NOT EXISTS \`${namaDb}\`
       CHARACTER SET utf8mb4
       COLLATE utf8mb4_unicode_ci`,
  );
  await koneksi.query(`USE \`${namaDb}\``);
  await koneksi.query(sql);
  console.log(`Skema database "${namaDb}" berhasil dibuat/diperbarui.`);
} finally {
  await koneksi.end();
}
