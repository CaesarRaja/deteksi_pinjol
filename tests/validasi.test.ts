import assert from "node:assert/strict";
import { test } from "node:test";
import {
  keAngka,
  validasiKriteria,
  validasiPenyelenggara,
  validasiProfil,
  validasiProduk,
} from "../lib/validasi.ts";
import type { ProfilPinjaman } from "../lib/types.ts";

test("keAngka memahami format angka Indonesia", () => {
  assert.equal(keAngka("8500000"), 8_500_000);
  assert.equal(keAngka("1.000.000"), 1_000_000);
  assert.equal(keAngka("Rp 1.000.000"), 1_000_000);
  assert.equal(keAngka("12,5"), 12.5);
  assert.equal(keAngka("12.5"), 12.5);
  assert.equal(keAngka("1.234,56"), 1234.56);
  assert.equal(keAngka("-5.000"), -5000);
  assert.equal(keAngka("abc"), 0);
  assert.equal(keAngka(null), 0);
});

test("validasiProfil menolak data di luar batas", () => {
  const valid: ProfilPinjaman = {
    idPengguna: "1",
    penghasilan: 8_500_000,
    pengeluaran: 4_200_000,
    jumlahPinjaman: 10_000_000,
    tenor: 12,
    profilRisiko: "Sedang",
  };
  assert.equal(validasiProfil(valid), null);
  assert.match(
    validasiProfil({ ...valid, penghasilan: 50_000 }) ?? "",
    /minimal/,
  );
  assert.match(
    validasiProfil({ ...valid, pengeluaran: 9_000_000 }) ?? "",
    /lebih kecil/,
  );
  assert.match(validasiProfil({ ...valid, tenor: 37 }) ?? "", /Tenor/);
  assert.match(
    validasiProfil({ ...valid, profilRisiko: "Ekstrem" as never }) ?? "",
    /tidak valid/,
  );
});

test("validasiPenyelenggara memeriksa nomor izin", () => {
  assert.equal(
    validasiPenyelenggara({
      nama: "PT Contoh",
      namaAplikasi: "ContohApp",
      nomorIzin: "POJK 10/2022/KMK-01",
    }),
    null,
  );
  assert.match(
    validasiPenyelenggara({
      nama: "PT Contoh",
      namaAplikasi: "ContohApp",
      nomorIzin: "abcdef",
    }) ?? "",
    /memuat angka/,
  );
  assert.match(
    validasiPenyelenggara({
      nama: "PT Contoh",
      namaAplikasi: "ContohApp",
      nomorIzin: "POJK#10",
    }) ?? "",
    /tidak valid/,
  );
});

test("validasiProduk dan validasiKriteria menolak nilai tidak wajar", () => {
  assert.match(
    validasiProduk({
      idPenyelenggara: "1",
      namaProduk: "X",
      bunga: 101,
      biaya: 0,
      tenorMaks: 12,
      plafon: 1_000_000,
    }) ?? "",
    /Bunga/,
  );
  assert.equal(
    validasiKriteria([
      { idKriteria: "1", nama: "A", bobot: 60, arah: "cost" },
      { idKriteria: "2", nama: "B", bobot: 40, arah: "benefit" },
    ]),
    null,
  );
  assert.match(
    validasiKriteria([
      { idKriteria: "1", nama: "A", bobot: 25, arah: "cost" },
    ]) ?? "",
    /Total bobot harus 100/,
  );
});
