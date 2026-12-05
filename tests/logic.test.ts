import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bobotUntukProfil,
  hitungCicilanBulanan,
  hitungRekomendasi,
  hitungVerifikasi,
} from "../lib/logic.ts";
import type {
  Kriteria,
  Penyelenggara,
  ProdukPinjaman,
  ProfilPinjaman,
} from "../lib/types.ts";

const penyelenggara: Penyelenggara[] = [
  {
    idPenyelenggara: "1",
    nama: "PT Kredit Mega Finansial Indonesia",
    namaAplikasi: "Kredit Mega",
    nomorIzin: "POJK 10/2022/KMK-01",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "2",
    nama: "PT Dana Cepat Nusantara",
    namaAplikasi: "DanaCepat",
    nomorIzin: "POJK 12/2022/KMK-015",
    statusLegal: "Legal",
  },
  {
    idPenyelenggara: "3",
    nama: "PT Finansial Rakyat Mandiri",
    namaAplikasi: "FinansialRakyat",
    nomorIzin: "POJK 14/2022/KMK-019",
    statusLegal: "Ilegal",
  },
  {
    idPenyelenggara: "4",
    nama: "PT Baru Menunggu",
    namaAplikasi: "BaruApp",
    nomorIzin: "POJK 99/2026/KMK-001",
    statusLegal: "Menunggu Verifikasi",
  },
];

const izinDiperbolehkan = ["INTERNET", "CAMERA", "ACCESS_FINE_LOCATION"];

const kriteria: Kriteria[] = [
  { idKriteria: "1", nama: "Bunga", bobot: 35, arah: "cost" },
  { idKriteria: "2", nama: "Biaya", bobot: 20, arah: "cost" },
  { idKriteria: "3", nama: "Tenor", bobot: 20, arah: "benefit" },
  { idKriteria: "4", nama: "Plafon", bobot: 25, arah: "benefit" },
];

const produk: ProdukPinjaman[] = [
  {
    idProduk: "10",
    idPenyelenggara: "1",
    namaProduk: "Produk Murah",
    bunga: 10,
    biaya: 0,
    tenorMaks: 24,
    plafon: 100_000_000,
  },
  {
    idProduk: "11",
    idPenyelenggara: "2",
    namaProduk: "Produk Standar",
    bunga: 20,
    biaya: 25_000,
    tenorMaks: 12,
    plafon: 10_000_000,
  },
  {
    idProduk: "12",
    idPenyelenggara: "3",
    namaProduk: "Produk Ilegal Terbaik",
    bunga: 1,
    biaya: 0,
    tenorMaks: 36,
    plafon: 200_000_000,
  },
  {
    idProduk: "13",
    idPenyelenggara: "4",
    namaProduk: "Produk Menunggu",
    bunga: 2,
    biaya: 0,
    tenorMaks: 36,
    plafon: 200_000_000,
  },
];

const profil: ProfilPinjaman = {
  idPengguna: "1",
  penghasilan: 20_000_000,
  pengeluaran: 1_000_000,
  jumlahPinjaman: 5_000_000,
  tenor: 12,
  profilRisiko: "Sedang",
};

test("hitungVerifikasi mengenali nama, aplikasi, dan nomor izin", () => {
  assert.equal(
    hitungVerifikasi("Kredit Mega", [], penyelenggara, izinDiperbolehkan)
      .statusLegal,
    "Legal",
  );
  assert.equal(
    hitungVerifikasi("danacepat", [], penyelenggara, izinDiperbolehkan)
      .statusLegal,
    "Legal",
  );
  assert.equal(
    hitungVerifikasi(
      "POJK 10/2022/KMK-01",
      [],
      penyelenggara,
      izinDiperbolehkan,
    ).idPenyelenggara,
    "1",
  );
});

test("hitungVerifikasi membedakan status ilegal dan menunggu", () => {
  assert.equal(
    hitungVerifikasi("Finansial Rakyat", [], penyelenggara, izinDiperbolehkan)
      .statusLegal,
    "Ilegal",
  );
  const pending = hitungVerifikasi(
    "BaruApp",
    [],
    penyelenggara,
    izinDiperbolehkan,
  );
  assert.equal(pending.statusLegal, "Menunggu Verifikasi");
  assert.match(pending.peringatan, /belum diverifikasi OJK/);
});

test("hitungVerifikasi tidak false-positive pada kalimat negasi", () => {
  assert.equal(
    hitungVerifikasi("bukan Kredit Mega", [], penyelenggara, izinDiperbolehkan)
      .statusLegal,
    "Tidak Terdaftar",
  );
  assert.equal(
    hitungVerifikasi("", [], penyelenggara, izinDiperbolehkan).statusLegal,
    "Tidak Terdaftar",
  );
});

test("hitungVerifikasi menandai izin di luar daftar diperbolehkan", () => {
  const hasil = hitungVerifikasi(
    "Kredit Mega",
    ["internet", "READ_SMS", "READ_CONTACTS"],
    penyelenggara,
    izinDiperbolehkan,
  );
  assert.deepEqual(hasil.izinMencurigakan, ["READ_SMS", "READ_CONTACTS"]);
  assert.match(hasil.peringatan, /Izin mencurigakan/);
});

test("bobotUntukProfil selalu berjumlah 100 untuk semua profil", () => {
  for (const risiko of ["Rendah", "Sedang", "Tinggi"] as const) {
    const bobot = bobotUntukProfil(risiko, kriteria);
    const total = bobot.reduce((jumlah, k) => jumlah + k.bobot, 0);
    assert.ok(Math.abs(total - 100) < 0.0001, `total ${risiko} = ${total}`);
  }
});

test("hitungCicilanBulanan memperhitungkan bunga tahunan dan tenor", () => {
  const produkUji = { bunga: 12, biaya: 0 };
  assert.equal(hitungCicilanBulanan(produkUji, 12_000_000, 12), 1_120_000);
  assert.equal(hitungCicilanBulanan(produkUji, 12_000_000, 24), 620_000);
  assert.equal(
    hitungCicilanBulanan({ bunga: 12, biaya: 120_000 }, 12_000_000, 12),
    1_130_000,
  );
});

test("hitungRekomendasi hanya memakai produk Legal dan mengurutkan", () => {
  const hasil = hitungRekomendasi(profil, produk, penyelenggara, kriteria);
  assert.equal(hasil.items.length, 2);
  assert.ok(!hasil.items.some((item) => item.idProduk === "12"));
  assert.ok(!hasil.items.some((item) => item.idProduk === "13"));

  const [pertama, kedua] = hasil.items;
  assert.equal(pertama.peringkat, 1);
  assert.equal(kedua.peringkat, 2);
  assert.ok(pertama.nilaiAkhir >= kedua.nilaiAkhir);
  assert.ok(pertama.cocok);
  assert.match(pertama.alasan, /Penyelenggara berizin OJK/);
});

test("hitungRekomendasi mengembalikan kosong bila tidak ada produk legal", () => {
  const hanyaIlegal = produk.filter((p) => p.idPenyelenggara === "3");
  const hasil = hitungRekomendasi(
    profil,
    hanyaIlegal,
    penyelenggara,
    kriteria,
  );
  assert.deepEqual(hasil.items, []);
});
