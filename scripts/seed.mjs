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

/** Tanggal YYYY-MM-DD menurut WIB, sekian hari ke belakang. */
function tanggalDariHariLalu(offset) {
  const d = new Date(Date.now() - Number(offset ?? 0) * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(d);
}

function waktuDariHariLalu(offset, jam = "09:00:00") {
  return `${tanggalDariHariLalu(offset)} ${jam}`;
}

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

async function seedProfil(akun) {
  for (const p of data.profilPinjaman ?? []) {
    const idPengguna = akun[p.emailPengguna]?.idPengguna;
    if (!idPengguna) continue;
    await koneksi.execute(
      `INSERT INTO profil_pinjaman
         (id_pengguna, penghasilan, pengeluaran, jumlah_pinjaman, tenor, profil_risiko)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         penghasilan = VALUES(penghasilan),
         pengeluaran = VALUES(pengeluaran),
         jumlah_pinjaman = VALUES(jumlah_pinjaman),
         tenor = VALUES(tenor),
         profil_risiko = VALUES(profil_risiko)`,
      [
        idPengguna,
        p.penghasilan,
        p.pengeluaran,
        p.jumlahPinjaman,
        p.tenor,
        p.profilRisiko,
      ],
    );
  }
  console.log(`  ✓ ${data.profilPinjaman?.length ?? 0} profil pinjaman`);
}

async function seedRiwayatVerifikasi(akun) {
  for (const r of data.riwayatVerifikasi ?? []) {
    const idPengguna = akun[r.emailPengguna]?.idPengguna;
    if (!idPengguna) continue;
    const idRiwayat = Number(r.idRiwayat);
    await koneksi.execute(
      `INSERT INTO riwayat_sistem (id_riwayat, id_pengguna, jenis, tanggal)
       VALUES (?, ?, 'Verifikasi', ?)
       ON DUPLICATE KEY UPDATE
         id_pengguna = VALUES(id_pengguna),
         jenis = VALUES(jenis),
         tanggal = VALUES(tanggal)`,
      [idRiwayat, idPengguna, tanggalDariHariLalu(r.hariLalu)],
    );
    await koneksi.execute(
      `INSERT INTO hasil_verifikasi
         (id_riwayat, nama_aplikasi, status_legal, izin_mencurigakan, peringatan, id_penyelenggara)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         nama_aplikasi = VALUES(nama_aplikasi),
         status_legal = VALUES(status_legal),
         izin_mencurigakan = VALUES(izin_mencurigakan),
         peringatan = VALUES(peringatan),
         id_penyelenggara = VALUES(id_penyelenggara)`,
      [
        idRiwayat,
        r.namaAplikasi,
        r.statusLegal,
        JSON.stringify(r.izinMencurigakan ?? []),
        r.peringatan,
        r.idPenyelenggara ? Number(r.idPenyelenggara) : null,
      ],
    );
  }
  console.log(`  ✓ ${data.riwayatVerifikasi?.length ?? 0} riwayat verifikasi`);
}

async function seedRiwayatRekomendasi(akun) {
  for (const r of data.riwayatRekomendasi ?? []) {
    const idPengguna = akun[r.emailPengguna]?.idPengguna;
    if (!idPengguna) continue;
    const idRiwayat = Number(r.idRiwayat);
    await koneksi.execute(
      `INSERT INTO riwayat_sistem (id_riwayat, id_pengguna, jenis, tanggal)
       VALUES (?, ?, 'Rekomendasi', ?)
       ON DUPLICATE KEY UPDATE
         id_pengguna = VALUES(id_pengguna),
         jenis = VALUES(jenis),
         tanggal = VALUES(tanggal)`,
      [idRiwayat, idPengguna, tanggalDariHariLalu(r.hariLalu)],
    );
    await koneksi.execute(
      `INSERT INTO hasil_rekomendasi (id_riwayat, jumlah_pinjaman, tenor, profil_risiko)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         jumlah_pinjaman = VALUES(jumlah_pinjaman),
         tenor = VALUES(tenor),
         profil_risiko = VALUES(profil_risiko)`,
      [idRiwayat, r.jumlahPinjaman, r.tenor, r.profilRisiko],
    );
    await koneksi.execute(
      "DELETE FROM hasil_rekomendasi_item WHERE id_riwayat = ?",
      [idRiwayat],
    );
    for (const item of r.items ?? []) {
      await koneksi.execute(
        `INSERT INTO hasil_rekomendasi_item
           (id_riwayat, id_produk, peringkat, nilai_akhir, alasan, cocok)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          idRiwayat,
          Number(item.idProduk),
          item.peringkat,
          item.nilaiAkhir,
          item.alasan,
          item.cocok ? 1 : 0,
        ],
      );
    }
  }
  console.log(`  ✓ ${data.riwayatRekomendasi?.length ?? 0} riwayat rekomendasi`);
}

async function seedAuditLog(akun) {
  for (const a of data.auditLog ?? []) {
    const idAktor = a.emailAktor ? akun[a.emailAktor]?.idPengguna ?? null : null;
    await koneksi.execute(
      `INSERT INTO audit_log
         (id_audit, id_aktor, aksi, entitas, id_entitas, detail, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         id_aktor = VALUES(id_aktor),
         aksi = VALUES(aksi),
         entitas = VALUES(entitas),
         id_entitas = VALUES(id_entitas),
         detail = VALUES(detail),
         created_at = VALUES(created_at)`,
      [
        Number(a.idAudit),
        idAktor,
        a.aksi,
        a.entitas,
        a.idEntitas ?? null,
        a.detail ? JSON.stringify(a.detail) : null,
        waktuDariHariLalu(a.hariLalu, a.jam),
      ],
    );
  }
  console.log(`  ✓ ${data.auditLog?.length ?? 0} audit log`);
}

async function seedLaporan(akun) {
  for (const l of data.laporan ?? []) {
    const idPengguna = akun[l.emailPengguna]?.idPengguna;
    if (!idPengguna) continue;
    await koneksi.execute(
      `INSERT INTO laporan
         (id_laporan, id_pengguna, periode_awal, periode_akhir, filter, format, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         id_pengguna = VALUES(id_pengguna),
         periode_awal = VALUES(periode_awal),
         periode_akhir = VALUES(periode_akhir),
         filter = VALUES(filter),
         format = VALUES(format),
         created_at = VALUES(created_at)`,
      [
        Number(l.idLaporan),
        idPengguna,
        l.periodeAwal ?? null,
        l.periodeAkhir ?? null,
        l.filter,
        l.format,
        waktuDariHariLalu(l.hariLalu, l.jam),
      ],
    );
  }
  console.log(`  ✓ ${data.laporan?.length ?? 0} riwayat laporan`);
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

  console.log("→ Mengisi profil pinjaman...");
  await seedProfil(akun);

  console.log("→ Mengisi riwayat verifikasi...");
  await seedRiwayatVerifikasi(akun);

  console.log("→ Mengisi riwayat rekomendasi...");
  await seedRiwayatRekomendasi(akun);

  console.log("→ Mengisi audit log...");
  await seedAuditLog(akun);

  console.log("→ Mengisi riwayat laporan...");
  await seedLaporan(akun);

  console.log("\nSeed selesai. Akun demo:");
  for (const a of data.akunDemo) {
    console.log(`  ${a.peran.padEnd(14)} ${a.email} / ${a.kataSandi}`);
  }
  console.log("\nCatatan data uji:");
  console.log("  • pengguna@demo.com sudah terverifikasi, punya profil, riwayat, dan laporan.");
  console.log("  • pengguna.baru@demo.com belum terverifikasi untuk menguji UC-01.");
  console.log("  • Penyelenggara memiliki 1 izin Legal dan 1 Menunggu Verifikasi.");
}

try {
  await main();
} finally {
  await koneksi.end();
}
