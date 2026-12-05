import { execute, query, queryOne, transaksi, type SqlParam } from "./db";
import type {
  AuditLog,
  HasilRekomendasi,
  HasilVerifikasi,
  Kriteria,
  MateriEdukasi,
  Pengguna,
  Penyelenggara,
  ProdukPinjaman,
  ProfilPinjaman,
  RekomendasiItem,
  StatusLegal,
  StatusVerifikasi,
  StatistikDashboard,
} from "./types";

// ---------- Pemetaan baris database ----------

type BarisPengguna = {
  id_pengguna: number;
  nama: string;
  email: string;
  no_ponsel: string;
  status_verifikasi: StatusVerifikasi;
  peran: Pengguna["peran"];
  password_hash?: string;
};

const mapPengguna = (row: BarisPengguna): Pengguna => ({
  idPengguna: String(row.id_pengguna),
  nama: row.nama,
  email: row.email,
  noPonsel: row.no_ponsel,
  statusVerifikasi: row.status_verifikasi,
  peran: row.peran,
});

type BarisPenyelenggara = {
  id_penyelenggara: number;
  nama: string;
  nama_aplikasi: string;
  nomor_izin: string;
  status_legal: Penyelenggara["statusLegal"];
  id_pemilik: number | null;
};

const mapPenyelenggara = (row: BarisPenyelenggara): Penyelenggara => ({
  idPenyelenggara: String(row.id_penyelenggara),
  nama: row.nama,
  namaAplikasi: row.nama_aplikasi,
  nomorIzin: row.nomor_izin,
  statusLegal: row.status_legal,
  idPemilik: row.id_pemilik === null ? null : String(row.id_pemilik),
});

type BarisProduk = {
  id_produk: number;
  id_penyelenggara: number;
  nama_produk: string;
  bunga: string | number;
  biaya: string | number;
  tenor_maks: number;
  plafon: string | number;
};

const mapProduk = (row: BarisProduk): ProdukPinjaman => ({
  idProduk: String(row.id_produk),
  idPenyelenggara: String(row.id_penyelenggara),
  namaProduk: row.nama_produk,
  bunga: Number(row.bunga),
  biaya: Number(row.biaya),
  tenorMaks: Number(row.tenor_maks),
  plafon: Number(row.plafon),
});

const formatId = (id: number, panjang = 6): string =>
  String(id).padStart(panjang, "0");

const parseJsonArray = (value: unknown): string[] => {
  if (Array.isArray(value)) return value as string[];
  if (typeof value === "string" && value.length > 0) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

// ---------- Pengguna & autentikasi ----------

export async function cariPenggunaUntukLogin(email: string): Promise<{
  pengguna: Pengguna;
  idNumerik: number;
  passwordHash: string;
} | null> {
  const row = await queryOne<BarisPengguna>(
    `SELECT id_pengguna, nama, email, no_ponsel, status_verifikasi, peran, password_hash
       FROM pengguna WHERE email = ? LIMIT 1`,
    [email.trim().toLowerCase()],
  );
  if (!row) return null;
  return {
    pengguna: mapPengguna(row),
    idNumerik: row.id_pengguna,
    passwordHash: row.password_hash ?? "",
  };
}

export async function buatPengguna(input: {
  nama: string;
  email: string;
  noPonsel: string;
  passwordHash: string;
  peran: Pengguna["peran"];
  statusVerifikasi: StatusVerifikasi;
}): Promise<{ idNumerik: number; pengguna: Pengguna }> {
  const hasil = await execute(
    `INSERT INTO pengguna (nama, email, no_ponsel, password_hash, status_verifikasi, peran)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      input.nama,
      input.email.trim().toLowerCase(),
      input.noPonsel,
      input.passwordHash,
      input.statusVerifikasi,
      input.peran,
    ],
  );
  const row = await queryOne<BarisPengguna>(
    `SELECT id_pengguna, nama, email, no_ponsel, status_verifikasi, peran
       FROM pengguna WHERE id_pengguna = ?`,
    [hasil.insertId],
  );
  return { idNumerik: hasil.insertId, pengguna: mapPengguna(row!) };
}

export async function ubahStatusVerifikasi(
  idPengguna: string,
  status: StatusVerifikasi,
): Promise<void> {
  await execute("UPDATE pengguna SET status_verifikasi = ? WHERE id_pengguna = ?", [
    status,
    Number(idPengguna),
  ]);
}

// ---------- Profil pinjaman ----------

type BarisProfil = {
  id_pengguna: number;
  penghasilan: string | number;
  pengeluaran: string | number;
  jumlah_pinjaman: string | number;
  tenor: number;
  profil_risiko: ProfilPinjaman["profilRisiko"];
};

export async function ambilProfil(idPengguna: string): Promise<ProfilPinjaman | null> {
  const row = await queryOne<BarisProfil>(
    `SELECT id_pengguna, penghasilan, pengeluaran, jumlah_pinjaman, tenor, profil_risiko
       FROM profil_pinjaman WHERE id_pengguna = ?`,
    [Number(idPengguna)],
  );
  if (!row) return null;
  return {
    idPengguna: String(row.id_pengguna),
    penghasilan: Number(row.penghasilan),
    pengeluaran: Number(row.pengeluaran),
    jumlahPinjaman: Number(row.jumlah_pinjaman),
    tenor: Number(row.tenor),
    profilRisiko: row.profil_risiko,
  };
}

export async function simpanProfil(profil: ProfilPinjaman): Promise<void> {
  await execute(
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
      Number(profil.idPengguna),
      profil.penghasilan,
      profil.pengeluaran,
      profil.jumlahPinjaman,
      profil.tenor,
      profil.profilRisiko,
    ],
  );
}

// ---------- Penyelenggara ----------

export async function ambilPenyelenggara(filter?: {
  idPemilik?: string;
  hanyaLegal?: boolean;
}): Promise<Penyelenggara[]> {
  const syarat: string[] = [];
  const params: SqlParam[] = [];
  if (filter?.idPemilik) {
    syarat.push("id_pemilik = ?");
    params.push(Number(filter.idPemilik));
  }
  if (filter?.hanyaLegal) {
    syarat.push("status_legal = 'Legal'");
  }
  const where = syarat.length ? `WHERE ${syarat.join(" AND ")}` : "";
  const rows = await query<BarisPenyelenggara>(
    `SELECT id_penyelenggara, nama, nama_aplikasi, nomor_izin, status_legal, id_pemilik
       FROM penyelenggara ${where} ORDER BY nama ASC`,
    params,
  );
  return rows.map(mapPenyelenggara);
}

export async function ambilPenyelenggaraById(
  id: string,
): Promise<Penyelenggara | null> {
  const row = await queryOne<BarisPenyelenggara>(
    `SELECT id_penyelenggara, nama, nama_aplikasi, nomor_izin, status_legal, id_pemilik
       FROM penyelenggara WHERE id_penyelenggara = ?`,
    [Number(id)],
  );
  return row ? mapPenyelenggara(row) : null;
}

export async function simpanPenyelenggara(input: {
  idPenyelenggara?: string | null;
  nama: string;
  namaAplikasi: string;
  nomorIzin: string;
  statusLegal: Penyelenggara["statusLegal"];
  idPemilik?: string | null;
}): Promise<Penyelenggara> {
  if (input.idPenyelenggara) {
    await execute(
      `UPDATE penyelenggara
          SET nama = ?, nama_aplikasi = ?, nomor_izin = ?, status_legal = ?,
              id_pemilik = COALESCE(?, id_pemilik)
        WHERE id_penyelenggara = ?`,
      [
        input.nama,
        input.namaAplikasi,
        input.nomorIzin,
        input.statusLegal,
        input.idPemilik ? Number(input.idPemilik) : null,
        Number(input.idPenyelenggara),
      ],
    );
    return (await ambilPenyelenggaraById(input.idPenyelenggara))!;
  }

  const hasil = await execute(
    `INSERT INTO penyelenggara (nama, nama_aplikasi, nomor_izin, status_legal, id_pemilik)
     VALUES (?, ?, ?, ?, ?)`,
    [
      input.nama,
      input.namaAplikasi,
      input.nomorIzin,
      input.statusLegal,
      input.idPemilik ? Number(input.idPemilik) : null,
    ],
  );
  return (await ambilPenyelenggaraById(String(hasil.insertId)))!;
}

export async function ubahStatusPenyelenggara(
  id: string,
  status: Penyelenggara["statusLegal"],
): Promise<boolean> {
  const hasil = await execute(
    "UPDATE penyelenggara SET status_legal = ? WHERE id_penyelenggara = ?",
    [status, Number(id)],
  );
  return hasil.affectedRows > 0;
}

// ---------- Produk pinjaman ----------

export async function ambilProduk(filter?: {
  idPemilik?: string;
  idPenyelenggara?: string;
}): Promise<ProdukPinjaman[]> {
  const syarat: string[] = [];
  const params: SqlParam[] = [];
  if (filter?.idPemilik) {
    syarat.push("p.id_pemilik = ?");
    params.push(Number(filter.idPemilik));
  }
  if (filter?.idPenyelenggara) {
    syarat.push("pr.id_penyelenggara = ?");
    params.push(Number(filter.idPenyelenggara));
  }
  const where = syarat.length ? `WHERE ${syarat.join(" AND ")}` : "";
  const rows = await query<BarisProduk>(
    `SELECT pr.id_produk, pr.id_penyelenggara, pr.nama_produk, pr.bunga,
            pr.biaya, pr.tenor_maks, pr.plafon
       FROM produk_pinjaman pr
       JOIN penyelenggara p ON p.id_penyelenggara = pr.id_penyelenggara
       ${where}
      ORDER BY pr.nama_produk ASC`,
    params,
  );
  return rows.map(mapProduk);
}

export async function ambilProdukById(id: string): Promise<ProdukPinjaman | null> {
  const row = await queryOne<BarisProduk>(
    `SELECT id_produk, id_penyelenggara, nama_produk, bunga, biaya, tenor_maks, plafon
       FROM produk_pinjaman WHERE id_produk = ?`,
    [Number(id)],
  );
  return row ? mapProduk(row) : null;
}

export async function simpanProduk(input: {
  idProduk?: string | null;
  idPenyelenggara: string;
  namaProduk: string;
  bunga: number;
  biaya: number;
  tenorMaks: number;
  plafon: number;
}): Promise<ProdukPinjaman> {
  if (input.idProduk) {
    await execute(
      `UPDATE produk_pinjaman
          SET id_penyelenggara = ?, nama_produk = ?, bunga = ?, biaya = ?,
              tenor_maks = ?, plafon = ?
        WHERE id_produk = ?`,
      [
        Number(input.idPenyelenggara),
        input.namaProduk,
        input.bunga,
        input.biaya,
        input.tenorMaks,
        input.plafon,
        Number(input.idProduk),
      ],
    );
    return (await ambilProdukById(input.idProduk))!;
  }

  const hasil = await execute(
    `INSERT INTO produk_pinjaman
       (id_penyelenggara, nama_produk, bunga, biaya, tenor_maks, plafon)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      Number(input.idPenyelenggara),
      input.namaProduk,
      input.bunga,
      input.biaya,
      input.tenorMaks,
      input.plafon,
    ],
  );
  return (await ambilProdukById(String(hasil.insertId)))!;
}

// ---------- Kriteria & izin ----------

export async function ambilKriteria(): Promise<Kriteria[]> {
  const rows = await query<{
    id_kriteria: number;
    nama: string;
    bobot: string | number;
    arah: "cost" | "benefit";
  }>("SELECT id_kriteria, nama, bobot, arah FROM kriteria ORDER BY id_kriteria ASC");
  return rows.map((row) => ({
    idKriteria: String(row.id_kriteria),
    nama: row.nama,
    bobot: Number(row.bobot),
    arah: row.arah,
  }));
}

export async function simpanKriteria(list: Kriteria[]): Promise<void> {
  await transaksi(async (conn) => {
    for (const k of list) {
      await conn.execute(
        "UPDATE kriteria SET nama = ?, bobot = ?, arah = ? WHERE id_kriteria = ?",
        [k.nama, k.bobot, k.arah, Number(k.idKriteria)],
      );
    }
  });
}

export async function ambilIzinDiperbolehkan(): Promise<string[]> {
  const rows = await query<{ nama_izin: string }>(
    "SELECT nama_izin FROM izin_diperbolehkan ORDER BY id_izin ASC",
  );
  return rows.map((row) => row.nama_izin);
}

export async function ambilMateriEdukasi(): Promise<MateriEdukasi[]> {
  const rows = await query<{
    id_materi: number;
    topik: string;
    ringkasan: string;
    isi: unknown;
    ikon: string;
  }>("SELECT id_materi, topik, ringkasan, isi, ikon FROM materi_edukasi ORDER BY id_materi ASC");
  return rows.map((row) => ({
    idMateri: String(row.id_materi).padStart(4, "0"),
    topik: row.topik,
    ringkasan: row.ringkasan,
    isi: parseJsonArray(row.isi),
    ikon: row.ikon,
  }));
}

// ---------- Riwayat: verifikasi ----------

export async function simpanHasilVerifikasi(input: {
  idPengguna: string;
  tanggal: string;
  namaAplikasi: string;
  statusLegal: StatusLegal;
  izinMencurigakan: string[];
  peringatan: string;
  idPenyelenggara: string | null;
}): Promise<string> {
  const id = await transaksi(async (conn) => {
    const [riwayat] = await conn.execute(
      "INSERT INTO riwayat_sistem (id_pengguna, jenis, tanggal) VALUES (?, 'Verifikasi', ?)",
      [Number(input.idPengguna), input.tanggal],
    );
    const idRiwayat = (riwayat as { insertId: number }).insertId;
    await conn.execute(
      `INSERT INTO hasil_verifikasi
         (id_riwayat, nama_aplikasi, status_legal, izin_mencurigakan, peringatan, id_penyelenggara)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        idRiwayat,
        input.namaAplikasi,
        input.statusLegal,
        JSON.stringify(input.izinMencurigakan),
        input.peringatan,
        input.idPenyelenggara ? Number(input.idPenyelenggara) : null,
      ],
    );
    return idRiwayat;
  });
  return formatId(id);
}

type BarisRiwayatVerifikasi = {
  id_riwayat: number;
  id_pengguna: number;
  tanggal: string;
  nama_aplikasi: string;
  status_legal: StatusLegal;
  izin_mencurigakan: unknown;
  peringatan: string;
};

export async function ambilRiwayatVerifikasi(
  idPengguna: string,
  opts?: { dari?: string; sampai?: string; limit?: number },
): Promise<HasilVerifikasi[]> {
  const syarat = ["r.id_pengguna = ?", "r.jenis = 'Verifikasi'"];
  const params: SqlParam[] = [Number(idPengguna)];
  if (opts?.dari) {
    syarat.push("r.tanggal >= ?");
    params.push(opts.dari);
  }
  if (opts?.sampai) {
    syarat.push("r.tanggal <= ?");
    params.push(opts.sampai);
  }
  const limit = opts?.limit ? `LIMIT ${Number(opts.limit)}` : "";
  const rows = await query<BarisRiwayatVerifikasi>(
    `SELECT r.id_riwayat, r.id_pengguna, r.tanggal, h.nama_aplikasi,
            h.status_legal, h.izin_mencurigakan, h.peringatan
       FROM riwayat_sistem r
       JOIN hasil_verifikasi h ON h.id_riwayat = r.id_riwayat
       WHERE ${syarat.join(" AND ")}
       ORDER BY r.tanggal DESC, r.id_riwayat DESC ${limit}`,
    params,
  );
  return rows.map((row) => ({
    idRiwayat: formatId(row.id_riwayat),
    idPengguna: String(row.id_pengguna),
    tanggal: row.tanggal,
    namaAplikasi: row.nama_aplikasi,
    statusLegal: row.status_legal,
    izinMencurigakan: parseJsonArray(row.izin_mencurigakan),
    peringatan: row.peringatan,
  }));
}

// ---------- Riwayat: rekomendasi ----------

export async function simpanHasilRekomendasi(input: {
  idPengguna: string;
  tanggal: string;
  jumlahPinjaman: number;
  tenor: number;
  profilRisiko: ProfilPinjaman["profilRisiko"];
  items: RekomendasiItem[];
}): Promise<string> {
  const id = await transaksi(async (conn) => {
    const [riwayat] = await conn.execute(
      "INSERT INTO riwayat_sistem (id_pengguna, jenis, tanggal) VALUES (?, 'Rekomendasi', ?)",
      [Number(input.idPengguna), input.tanggal],
    );
    const idRiwayat = (riwayat as { insertId: number }).insertId;
    await conn.execute(
      `INSERT INTO hasil_rekomendasi (id_riwayat, jumlah_pinjaman, tenor, profil_risiko)
       VALUES (?, ?, ?, ?)`,
      [idRiwayat, input.jumlahPinjaman, input.tenor, input.profilRisiko],
    );
    for (const item of input.items) {
      await conn.execute(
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
    return idRiwayat;
  });
  return formatId(id);
}

type BarisRiwayatRekomendasi = {
  id_riwayat: number;
  id_pengguna: number;
  tanggal: string;
  jumlah_pinjaman: string | number;
  tenor: number;
  profil_risiko: ProfilPinjaman["profilRisiko"];
};

type BarisItemRekomendasi = {
  id_riwayat: number;
  id_produk: number;
  peringkat: number;
  nilai_akhir: string | number;
  alasan: string;
  cocok: number;
  nama_produk: string;
  bunga: string | number;
  biaya: string | number;
  tenor_maks: number;
  plafon: string | number;
  nama_penyelenggara: string;
  nomor_izin: string;
};

export async function ambilRiwayatRekomendasi(
  idPengguna: string,
  opts?: { dari?: string; sampai?: string; limit?: number },
): Promise<HasilRekomendasi[]> {
  const syarat = ["r.id_pengguna = ?", "r.jenis = 'Rekomendasi'"];
  const params: SqlParam[] = [Number(idPengguna)];
  if (opts?.dari) {
    syarat.push("r.tanggal >= ?");
    params.push(opts.dari);
  }
  if (opts?.sampai) {
    syarat.push("r.tanggal <= ?");
    params.push(opts.sampai);
  }
  const limit = opts?.limit ? `LIMIT ${Number(opts.limit)}` : "";
  const riwayat = await query<BarisRiwayatRekomendasi>(
    `SELECT r.id_riwayat, r.id_pengguna, r.tanggal,
            h.jumlah_pinjaman, h.tenor, h.profil_risiko
       FROM riwayat_sistem r
       JOIN hasil_rekomendasi h ON h.id_riwayat = r.id_riwayat
       WHERE ${syarat.join(" AND ")}
       ORDER BY r.tanggal DESC, r.id_riwayat DESC ${limit}`,
    params,
  );

  if (riwayat.length === 0) return [];

  const ids = riwayat.map((row) => row.id_riwayat);
  const placeholders = ids.map(() => "?").join(",");
  const items = await query<BarisItemRekomendasi>(
    `SELECT i.id_riwayat, i.id_produk, i.peringkat, i.nilai_akhir, i.alasan, i.cocok,
            pr.nama_produk, pr.bunga, pr.biaya, pr.tenor_maks, pr.plafon,
            pen.nama AS nama_penyelenggara, pen.nomor_izin
       FROM hasil_rekomendasi_item i
       JOIN produk_pinjaman pr ON pr.id_produk = i.id_produk
       JOIN penyelenggara pen ON pen.id_penyelenggara = pr.id_penyelenggara
       WHERE i.id_riwayat IN (${placeholders})
       ORDER BY i.id_riwayat ASC, i.peringkat ASC`,
    ids,
  );

  const perRiwayat = new Map<number, RekomendasiItem[]>();
  for (const row of items) {
    const daftar = perRiwayat.get(row.id_riwayat) ?? [];
    daftar.push({
      idProduk: String(row.id_produk),
      namaProduk: row.nama_produk,
      namaPenyelenggara: row.nama_penyelenggara,
      nomorIzin: row.nomor_izin,
      bunga: Number(row.bunga),
      biaya: Number(row.biaya),
      tenorMaks: Number(row.tenor_maks),
      plafon: Number(row.plafon),
      nilaiAkhir: Number(row.nilai_akhir),
      peringkat: row.peringkat,
      alasan: row.alasan,
      cocok: Boolean(row.cocok),
    });
    perRiwayat.set(row.id_riwayat, daftar);
  }

  return riwayat.map((row) => ({
    idRiwayat: formatId(row.id_riwayat),
    idPengguna: String(row.id_pengguna),
    tanggal: row.tanggal,
    jumlahPinjaman: Number(row.jumlah_pinjaman),
    tenor: Number(row.tenor),
    profilRisiko: row.profil_risiko,
    items: perRiwayat.get(row.id_riwayat) ?? [],
  }));
}

// ---------- Laporan & audit ----------

export async function simpanLaporan(input: {
  idPengguna: string;
  periodeAwal: string | null;
  periodeAkhir: string | null;
  filter: "Verifikasi" | "Rekomendasi" | "Semua";
  format: "PDF" | "Excel";
}): Promise<void> {
  await execute(
    `INSERT INTO laporan (id_pengguna, periode_awal, periode_akhir, filter, format)
     VALUES (?, ?, ?, ?, ?)`,
    [
      Number(input.idPengguna),
      input.periodeAwal || null,
      input.periodeAkhir || null,
      input.filter,
      input.format,
    ],
  );
}

export async function catatAudit(input: {
  idAktor: string | null;
  aksi: string;
  entitas: string;
  idEntitas?: string | null;
  detail?: Record<string, unknown> | null;
}): Promise<void> {
  await execute(
    `INSERT INTO audit_log (id_aktor, aksi, entitas, id_entitas, detail)
     VALUES (?, ?, ?, ?, ?)`,
    [
      input.idAktor ? Number(input.idAktor) : null,
      input.aksi,
      input.entitas,
      input.idEntitas ?? null,
      input.detail ? JSON.stringify(input.detail) : null,
    ],
  );
}

export async function ambilAuditLog(limit = 100): Promise<AuditLog[]> {
  const rows = await query<{
    id_audit: number;
    id_aktor: number | null;
    nama_aktor: string | null;
    aksi: string;
    entitas: string;
    id_entitas: string | null;
    detail: unknown;
    created_at: string;
  }>(
    `SELECT a.id_audit, a.id_aktor, p.nama AS nama_aktor, a.aksi, a.entitas,
            a.id_entitas, a.detail, a.created_at
       FROM audit_log a
       LEFT JOIN pengguna p ON p.id_pengguna = a.id_aktor
      ORDER BY a.created_at DESC, a.id_audit DESC
      LIMIT ${Number(limit)}`,
  );
  return rows.map((row) => ({
    idAudit: String(row.id_audit),
    idAktor: row.id_aktor === null ? null : String(row.id_aktor),
    namaAktor: row.nama_aktor,
    aksi: row.aksi,
    entitas: row.entitas,
    idEntitas: row.id_entitas,
    detail:
      row.detail === null
        ? null
        : typeof row.detail === "string"
          ? row.detail
          : JSON.stringify(row.detail),
    tanggal: row.created_at,
  }));
}

// ---------- Statistik dashboard ----------

export async function ambilStatistikDashboard(): Promise<StatistikDashboard> {
  const [penyelenggara] = await query<{
    legal: number;
    ilegal: number;
  }>(
    `SELECT SUM(status_legal = 'Legal') AS legal, SUM(status_legal = 'Ilegal') AS ilegal
       FROM penyelenggara`,
  );
  const [produk] = await query<{ total: number }>(
    "SELECT COUNT(*) AS total FROM produk_pinjaman",
  );
  const [kriteria] = await query<{ total: number }>(
    "SELECT COUNT(*) AS total FROM kriteria",
  );
  const [verifikasi] = await query<{ total: number }>(
    "SELECT COUNT(*) AS total FROM riwayat_sistem WHERE jenis = 'Verifikasi'",
  );
  const [rekomendasi] = await query<{ total: number }>(
    "SELECT COUNT(*) AS total FROM riwayat_sistem WHERE jenis = 'Rekomendasi'",
  );
  return {
    penyelenggaraLegal: Number(penyelenggara?.legal ?? 0),
    penyelenggaraIlegal: Number(penyelenggara?.ilegal ?? 0),
    totalProduk: Number(produk?.total ?? 0),
    totalKriteria: Number(kriteria?.total ?? 0),
    totalVerifikasi: Number(verifikasi?.total ?? 0),
    totalRekomendasi: Number(rekomendasi?.total ?? 0),
  };
}

export async function ambilStatistikPenyelenggara(idPemilik: string): Promise<{
  totalPenyelenggara: number;
  totalLegal: number;
  totalProduk: number;
}> {
  const [p] = await query<{ total: number; legal: number }>(
    `SELECT COUNT(*) AS total, SUM(status_legal = 'Legal') AS legal
       FROM penyelenggara WHERE id_pemilik = ?`,
    [Number(idPemilik)],
  );
  const [pr] = await query<{ total: number }>(
    `SELECT COUNT(*) AS total
       FROM produk_pinjaman pr
       JOIN penyelenggara p ON p.id_penyelenggara = pr.id_penyelenggara
      WHERE p.id_pemilik = ?`,
    [Number(idPemilik)],
  );
  return {
    totalPenyelenggara: Number(p?.total ?? 0),
    totalLegal: Number(p?.legal ?? 0),
    totalProduk: Number(pr?.total ?? 0),
  };
}
