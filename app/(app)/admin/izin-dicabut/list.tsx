"use client";

import { useState, useTransition } from "react";
import { aktifkanPenyelenggaraAction } from "@/lib/actions/admin";
import { Card } from "@/components/ui";
import type { Penyelenggara } from "@/lib/types";

export function IzinDicabutList({
  data,
}: {
  data: Array<Penyelenggara & { jumlahProduk: number }>;
}) {
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [prosesId, setProsesId] = useState<string | null>(null);

  function aktifkan(p: Penyelenggara) {
    setProsesId(p.idPenyelenggara);
    startTransition(async () => {
      const hasil = await aktifkanPenyelenggaraAction(p.idPenyelenggara);
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
      setProsesId(null);
    });
  }

  return (
    <Card className="overflow-hidden">
      <div className="p-4 border-b border-outline-variant/50">
        <span className="text-[10px] uppercase tracking-widest text-secondary">
          Daftar Sanksi
        </span>
        <h3 className="font-display font-semibold text-primary">
          Penyelenggara dengan Izin Dicabut
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Penyelenggara</th>
              <th className="px-3 py-2">Nomor Izin</th>
              <th className="px-3 py-2">Produk Terdampak</th>
              <th className="px-3 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.idPenyelenggara} className="border-t border-outline-variant/40">
                <td className="px-3 py-2 tabular-nums text-[10px]">
                  {p.idPenyelenggara}
                </td>
                <td className="px-3 py-2">
                  <span className="font-medium text-primary">{p.nama}</span>
                  <span className="block text-[10px] text-on-surface-variant">
                    {p.namaAplikasi}
                  </span>
                </td>
                <td className="px-3 py-2 text-[10px] tabular-nums">
                  {p.nomorIzin}
                </td>
                <td className="px-3 py-2 tabular-nums">{p.jumlahProduk} produk</td>
                <td className="px-3 py-2">
                  <button
                    type="button"
                    disabled={pending && prosesId === p.idPenyelenggara}
                    onClick={() => aktifkan(p)}
                    className="text-[10px] bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded-lg font-semibold inline-flex items-center gap-1 disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-[13px]">
                      restart_alt
                    </span>
                    Aktifkan Kembali
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pesan && (
        <p
          className={`px-4 py-2 text-[11px] border-t border-outline-variant/40 ${
            pesan.ok ? "text-on-tertiary-container" : "text-error"
          }`}
        >
          {pesan.teks}
        </p>
      )}
    </Card>
  );
}
