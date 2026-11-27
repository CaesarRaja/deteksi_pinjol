"use client";

import { useState } from "react";
import { useStore, buatId } from "@/components/store";
import { PageHeader, Card, SectionTitle, Field, inputClass, EmptyState } from "@/components/ui";
import { formatRupiah, formatTanggal } from "@/lib/data";
import type { FilterLaporan, FormatLaporan } from "@/lib/types";

export default function LaporanPage() {
  const { verifikasi, rekomendasi, pengguna } = useStore();
  const [awal, setAwal] = useState("");
  const [akhir, setAkhir] = useState("");
  const [filter, setFilter] = useState<FilterLaporan>("Semua");
  const [format, setFormat] = useState<FormatLaporan>("Excel");

  const dalamPeriode = (t: string) =>
    (!awal || t >= awal) && (!akhir || t <= akhir);

  const verif = filter !== "Rekomendasi"
    ? verifikasi.filter((v) => dalamPeriode(v.tanggal))
    : [];
  const rekom = filter !== "Verifikasi"
    ? rekomendasi.filter((r) => dalamPeriode(r.tanggal))
    : [];
  const kosong = verif.length === 0 && rekom.length === 0;

  function ekspor() {
    if (kosong) return;
    if (format === "PDF") {
      window.print();
      return;
    }
    const rows: string[] = [];
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    rows.push(["Laporan", "ID Riwayat", "Tanggal", "Nama", "Status/Peringkat", "Nilai Akhir", "Keterangan"].map(esc).join(","));
    verif.forEach((v) => rows.push([esc("Verifikasi"), esc(v.idRiwayat), esc(v.tanggal), esc(v.namaAplikasi), esc(v.statusLegal), esc(""), esc(v.peringatan)].join(",")));
    rekom.forEach((r) => r.items.forEach((it) => rows.push([esc("Rekomendasi"), esc(r.idRiwayat), esc(r.tanggal), esc(it.namaProduk), esc(it.peringkat), esc(it.nilaiAkhir), esc(it.alasan)].join(","))));
    const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-pinjollegal-${buatId("LP")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHeader kode="UC-06 / Laporan" badge="Ekspor PDF • Excel"
        title="Laporan Verifikasi & Rekomendasi"
        description="Rekap hasil verifikasi legalitas dan rekomendasi pinjaman pada periode tertentu. Pilih filter dan format ekspor yang diinginkan.">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">description</span>
          ID Pengguna: {pengguna.idPengguna}
        </span>
      </PageHeader>

      <Card className="p-5 mb-5">
        <SectionTitle label="Periode & Filter" title="Buat Laporan" icon="filter_list" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field label="Periode Awal" icon="event">
            <input type="date" className={`${inputClass} pl-11`} value={awal} onChange={(e) => { setAwal(e.target.value); }} />
          </Field>
          <Field label="Periode Akhir" icon="event">
            <input type="date" className={`${inputClass} pl-11`} value={akhir} onChange={(e) => { setAkhir(e.target.value); }} />
          </Field>
          <div className="flex flex-col gap-1">
            <label className="text-[13px] font-medium text-on-surface">Filter</label>
            <select className={inputClass} value={filter} onChange={(e) => { setFilter(e.target.value as FilterLaporan); }}>
              <option>Verifikasi</option><option>Rekomendasi</option><option>Semua</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[13px] font-medium text-on-surface">Format</label>
            <select className={inputClass} value={format} onChange={(e) => setFormat(e.target.value as FormatLaporan)}>
              <option>PDF</option><option>Excel</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[11px] text-on-surface-variant">Periode: {awal || "awal"} s/d {akhir || "akhir"} • Filter: {filter}</p>
          <button onClick={() => { ekspor(); }} disabled={kosong}
            className="bg-secondary disabled:opacity-50 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">{format === "PDF" ? "picture_as_pdf" : "file_download"}</span>
            Ekspor {format}
          </button>
        </div>
      </Card>

      {kosong ? (
        <Card><EmptyState icon="inbox" title="Data tidak ditemukan" description="Tidak ada data pada periode dan filter yang dipilih. Ubah periode atau lakukan verifikasi dan permintaan rekomendasi terlebih dahulu." /></Card>
      ) : (
        <div className="grid grid-cols-12 gap-5 items-start">
          {verif.length > 0 && (
            <div className="col-span-12 xl:col-span-6">
              <Card className="overflow-hidden">
                <div className="p-4 border-b border-outline-variant/50 flex items-center justify-between">
                  <div><span className="text-[10px] uppercase tracking-widest text-secondary">Laporan F.1</span><h3 className="font-display font-semibold text-primary">Hasil Verifikasi Legalitas</h3></div>
                  <span className="text-xs text-on-surface-variant">{verif.length} baris</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
                      <tr><th className="px-3 py-2">No</th><th className="px-3 py-2">ID</th><th className="px-3 py-2">Tanggal</th><th className="px-3 py-2">Nama Aplikasi</th><th className="px-3 py-2">Status</th><th className="px-3 py-2">Izin Mencurigakan</th></tr>
                    </thead>
                    <tbody>
                      {verif.map((v, i) => (
                        <tr key={v.idRiwayat} className="border-t border-outline-variant/40">
                          <td className="px-3 py-2 tabular-nums">{i + 1}</td>
                          <td className="px-3 py-2 tabular-nums text-[10px]">{v.idRiwayat}</td>
                          <td className="px-3 py-2 whitespace-nowrap">{formatTanggal(v.tanggal)}</td>
                          <td className="px-3 py-2 font-medium">{v.namaAplikasi}</td>
                          <td className={`px-3 py-2 font-semibold ${v.statusLegal === "Legal" ? "text-on-tertiary-container" : "text-error"}`}>{v.statusLegal}</td>
                          <td className="px-3 py-2 text-[10px]">{v.izinMencurigakan.length ? v.izinMencurigakan.join(", ") : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}
          {rekom.length > 0 && (
            <div className="col-span-12 xl:col-span-6">
              <Card className="overflow-hidden">
                <div className="p-4 border-b border-outline-variant/50 flex items-center justify-between">
                  <div><span className="text-[10px] uppercase tracking-widest text-secondary">Laporan F.2</span><h3 className="font-display font-semibold text-primary">Hasil Rekomendasi</h3></div>
                  <span className="text-xs text-on-surface-variant">{rekom.length} permintaan</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
                      <tr><th className="px-3 py-2">No</th><th className="px-3 py-2">Tanggal</th><th className="px-3 py-2">Produk</th><th className="px-3 py-2">Peringkat</th><th className="px-3 py-2">Nilai Akhir</th><th className="px-3 py-2">Jumlah</th></tr>
                    </thead>
                    <tbody>
                      {rekom.flatMap((r) => r.items.slice(0, 5).map((it) => ({ r, it }))).map(({ r, it }, i) => (
                        <tr key={`${r.idRiwayat}-${it.idProduk}`} className="border-t border-outline-variant/40">
                          <td className="px-3 py-2 tabular-nums">{i + 1}</td>
                          <td className="px-3 py-2 whitespace-nowrap">{formatTanggal(r.tanggal)}</td>
                          <td className="px-3 py-2 font-medium">{it.namaProduk}<span className="block text-[10px] text-on-surface-variant">{it.namaPenyelenggara}</span></td>
                          <td className="px-3 py-2">{it.peringkat}</td>
                          <td className="px-3 py-2 font-semibold text-secondary tabular-nums">{it.nilaiAkhir.toFixed(1)}</td>
                          <td className="px-3 py-2 tabular-nums">{formatRupiah(r.jumlahPinjaman)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex justify-end print:hidden">
        <div className="text-right">
          <p className="text-[11px] text-on-surface-variant">Disetujui,</p>
          <p className="text-[11px] text-on-surface mt-8">Caesar Raja Yusri</p>
          <p className="text-[10px] text-on-surface-variant">ID Pengguna: {pengguna.idPengguna}</p>
        </div>
      </div>
    </>
  );
}
