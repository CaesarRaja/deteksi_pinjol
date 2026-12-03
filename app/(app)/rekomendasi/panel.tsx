"use client";

import { useState, useTransition } from "react";
import { hitungRekomendasiAction } from "@/lib/actions/rekomendasi";
import { Card, EmptyState, SectionTitle } from "@/components/ui";
import { formatRupiah, formatTanggal } from "@/lib/format";
import type {
  HasilRekomendasi,
  Kriteria,
  ProfilPinjaman,
  RekomendasiItem,
} from "@/lib/types";

export function RekomendasiPanel({
  profil,
  bobotAwal,
  riwayat,
}: {
  profil: ProfilPinjaman;
  bobotAwal: Kriteria[];
  riwayat: HasilRekomendasi[];
}) {
  const [items, setItems] = useState<RekomendasiItem[] | null>(null);
  const [bobot, setBobot] = useState<Kriteria[]>(bobotAwal);
  const [pesan, setPesan] = useState("");
  const [pending, startTransition] = useTransition();

  function jalankan() {
    startTransition(async () => {
      const hasil = await hitungRekomendasiAction();
      if (hasil.data) {
        setItems(hasil.data.items);
        setBobot(hasil.data.bobot);
      }
      setPesan(hasil.pesan);
    });
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-5">
        <Card className="p-5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {[
                { l: "Jumlah", v: formatRupiah(profil.jumlahPinjaman) },
                { l: "Tenor", v: `${profil.tenor} bulan` },
                { l: "Profil Risiko", v: profil.profilRisiko },
              ].map((x) => (
                <div key={x.l} className="rounded-lg bg-surface-container-low px-3 py-2">
                  <p className="text-[10px] text-on-surface-variant">{x.l}</p>
                  <p className="text-xs font-semibold text-primary">{x.v}</p>
                </div>
              ))}
            </div>
            <button
              onClick={jalankan}
              disabled={pending}
              className="bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-60 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              {pending ? "Menghitung…" : items ? "Hitung Ulang" : "Dapatkan Rekomendasi"}
            </button>
          </div>
          {pesan && (
            <p className="mt-3 text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">info</span>
              {pesan}
            </p>
          )}
        </Card>

        {items === null ? (
          <Card>
            <EmptyState
              icon="recommend"
              title="Belum ada rekomendasi"
              description="Klik tombol 'Dapatkan Rekomendasi' untuk menghitung urutan produk pinjaman legal yang paling sesuai dengan profil Anda."
            />
          </Card>
        ) : items.length === 0 ? (
          <Card>
            <EmptyState
              icon="sentiment_dissatisfied"
              title="Tidak ada rekomendasi"
              description="Belum ada produk dari penyelenggara berstatus Legal yang tersedia saat ini."
            />
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <Card
                key={item.idProduk}
                className={`p-4 sm:p-5 border-l-4 ${
                  item.cocok ? "border-on-tertiary-container" : "border-outline-variant"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold shrink-0 ${
                      item.peringkat === 1
                        ? "bg-secondary text-on-secondary"
                        : "bg-primary-fixed text-on-primary-fixed"
                    }`}
                  >
                    {item.peringkat}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-semibold text-base text-primary">
                          {item.namaProduk}
                        </h3>
                        <p className="text-[11px] text-on-surface-variant">
                          {item.namaPenyelenggara}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-xl text-secondary tabular-nums">
                          {item.nilaiAkhir.toFixed(1)}
                        </p>
                        <p className="text-[10px] text-on-surface-variant">Nilai Akhir</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                      {[
                        { l: "Bunga", v: `${item.bunga}%` },
                        { l: "Biaya", v: formatRupiah(item.biaya) },
                        { l: "Tenor Maks", v: `${item.tenorMaks} bln` },
                        { l: "Plafon", v: formatRupiah(item.plafon) },
                      ].map((x) => (
                        <div key={x.l} className="bg-surface-container-low rounded-lg px-2.5 py-1.5">
                          <p className="text-[9px] text-on-surface-variant uppercase tracking-wide">
                            {x.l}
                          </p>
                          <p className="text-xs font-semibold text-primary tabular-nums">
                            {x.v}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-start gap-2">
                      <span
                        className={`material-symbols-outlined text-[16px] shrink-0 ${
                          item.cocok ? "text-on-tertiary-container" : "text-on-surface-variant"
                        }`}
                      >
                        {item.cocok ? "check_circle" : "info"}
                      </span>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">
                        {item.alasan}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded-full">
                        {item.nomorIzin}
                      </span>
                      {item.cocok && (
                        <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-semibold">
                          Sesuai kemampuan bayar
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <Card className="p-5">
          <SectionTitle
            label="Transparansi Penilaian"
            title="Kriteria & Bobot"
            icon="tune"
          />
          <p className="text-[11px] text-on-surface-variant mb-3">
            Bobot disesuaikan dengan profil risiko{" "}
            <strong>{profil.profilRisiko}</strong> Anda. Total 100%.
          </p>
          <div className="flex flex-col gap-2.5">
            {bobot.map((k) => (
              <div key={k.idKriteria}>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-on-surface">
                    {k.nama}{" "}
                    <span className="text-on-surface-variant">
                      ({k.arah === "cost" ? "terendah terbaik" : "tertinggi terbaik"})
                    </span>
                  </span>
                  <span className="font-semibold text-secondary tabular-nums">
                    {k.bobot.toFixed(1)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full"
                    style={{ width: `${k.bobot}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle
            label="Riwayat"
            title="Permintaan Sebelumnya"
            icon="history"
            right={
              <span className="text-[11px] text-on-surface-variant">{riwayat.length} data</span>
            }
          />
          {riwayat.length === 0 ? (
            <p className="text-xs text-on-surface-variant py-4 text-center">
              Belum ada riwayat rekomendasi.
            </p>
          ) : (
            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
              {riwayat.map((r) => (
                <div key={r.idRiwayat} className="rounded-lg bg-surface-container-low px-3 py-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-primary">
                      {formatTanggal(r.tanggal)}
                    </p>
                    <span className="text-[10px] text-on-surface-variant">
                      {r.items.length} produk
                    </span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">
                    {r.profilRisiko} • {formatRupiah(r.jumlahPinjaman)} • {r.tenor} bln
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="bg-primary text-on-primary rounded-xl p-5">
          <span className="material-symbols-outlined text-[22px] text-primary-fixed-dim">
            policy
          </span>
          <h3 className="font-display font-semibold text-sm mt-2">
            Hanya Penyelenggara Legal
          </h3>
          <p className="text-[11px] text-primary-fixed mt-1 leading-relaxed">
            Produk dari penyelenggara dengan izin dicabut otomatis dikeluarkan dari
            perhitungan (Aturan Bisnis #4).
          </p>
        </div>
      </div>
    </div>
  );
}
