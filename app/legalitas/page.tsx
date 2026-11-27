"use client";

import { useState } from "react";
import { useStore, buatId, tanggalHariIni } from "@/components/store";
import { PageHeader, Card, SectionTitle, Field, inputClass, StatusPill, EmptyState } from "@/components/ui";
import { verifikasiLegalitas } from "@/lib/logic";
import { daftarIzinDiperbolehkan, izinDilarang, formatTanggal } from "@/lib/data";
import type { HasilVerifikasi } from "@/lib/types";

export default function LegalitasPage() {
  const { pengguna, tambahVerifikasi, verifikasi } = useStore();
  const [nama, setNama] = useState("");
  const [izin, setIzin] = useState("");
  const [hasil, setHasil] = useState<HasilVerifikasi | null>(null);
  const [touched, setTouched] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!nama.trim()) return;
    const daftarIzin = izin
      .split(/[,\n]/)
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const h = verifikasiLegalitas(
      nama,
      daftarIzin,
      pengguna.idPengguna,
      tanggalHariIni(),
      buatId("RV"),
    );
    setHasil(h);
    tambahVerifikasi(h);
  }

  return (
    <>
      <PageHeader kode="UC-03 / Kepatuhan Legalitas" badge="UC-11 • UC-12 • UC-13 • UC-15"
        title="Cek Legalitas Pinjol"
        description="Masukkan nama penyelenggara atau aplikasi pinjol untuk memeriksa status izin OJK-nya. Tambahkan daftar izin aplikasi untuk mendeteksi izin mencurigakan.">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">search</span>
          Pencarian &lt; 3 detik
        </span>
      </PageHeader>

      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
          <Card className="p-5 sm:p-6">
            <SectionTitle label="Formulir Pemeriksaan" title="Data Aplikasi Pinjol" icon="travel_explore" />
            <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
              <Field label="Nama Penyelenggara / Aplikasi" hint="X(40) • wajib" icon="search" error={touched && !nama.trim() ? "Nama penyelenggara atau aplikasi wajib diisi." : undefined}>
                <input className={`${inputClass} pl-11`} placeholder="Contoh: Kredit Mega atau DanaCepat" value={nama} onChange={(e) => setNama(e.target.value)} maxLength={40} />
              </Field>
              <Field label="Daftar Izin yang Diminta Aplikasi" hint="X(100) • opsional — pisahkan dengan koma" icon="mobile_friendly">
                <textarea className={`${inputClass} pl-11 min-h-20 resize-y`} placeholder="Contoh: INTERNET, CAMERA, READ_CONTACTS, READ_SMS" value={izin} onChange={(e) => setIzin(e.target.value)} maxLength={100} />
              </Field>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">info</span>Kosongkan izin bila ingin pemeriksaan status saja.</p>
                <button type="submit" className="bg-secondary hover:bg-on-secondary-fixed-variant text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm flex items-center gap-2 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>Periksa Legalitas
                </button>
              </div>
            </form>
          </Card>

          {hasil ? (
            <Card className={`p-5 sm:p-6 overflow-hidden border-l-4 ${hasil.statusLegal === "Legal" ? "border-on-tertiary-container" : "border-error"}`}>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Hasil Verifikasi • {formatTanggal(hasil.tanggal)}</span>
                  <h3 className="font-display font-semibold text-lg text-primary mt-0.5">{hasil.namaAplikasi}</h3>
                </div>
                <StatusPill status={hasil.statusLegal} />
              </div>
              <div className={`rounded-xl p-4 flex items-start gap-3 ${hasil.statusLegal === "Legal" ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-error-container text-on-error-container"}`}>
                <span className="material-symbols-outlined text-[22px] shrink-0">{hasil.statusLegal === "Legal" ? "verified" : "warning"}</span>
                <p className="text-xs leading-relaxed">{hasil.peringatan}</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 mt-4">
                <div className="bg-surface-container-low rounded-lg p-3">
                  <p className="text-[10px] text-on-surface-variant">ID Riwayat</p>
                  <p className="text-sm font-semibold text-primary tabular-nums">{hasil.idRiwayat}</p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3">
                  <p className="text-[10px] text-on-surface-variant">Status Izin</p>
                  <p className="text-sm font-semibold text-primary">{hasil.statusLegal}</p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3">
                  <p className="text-[10px] text-on-surface-variant">Izin Mencurigakan</p>
                  <p className="text-sm font-semibold text-primary">{hasil.izinMencurigakan.length ? `${hasil.izinMencurigakan.length} izin` : "Tidak ada"}</p>
                </div>
              </div>
              {hasil.izinMencurigakan.length > 0 && (
                <div className="mt-3">
                  <p className="text-[11px] font-semibold text-error mb-1.5">Izin mencurigakan terdeteksi:</p>
                  <div className="flex flex-wrap gap-1.5">{hasil.izinMencurigakan.map((i) => <span key={i} className="text-[10px] bg-error-container text-on-error-container px-2 py-1 rounded-full font-medium">{i}</span>)}</div>
                </div>
              )}
            </Card>
          ) : (
            <Card><EmptyState icon="search_off" title="Belum ada pemeriksaan" description="Masukkan nama aplikasi pinjol di atas untuk melihat status legalitas dan peringatan keamanannya." /></Card>
          )}
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <Card className="p-5">
            <SectionTitle label="Aturan OJK • CAMILAN" title="Izin yang Diperbolehkan" icon="policy" />
            <p className="text-[11px] text-on-surface-variant mb-3">Pinjol legal hanya boleh mengakses <strong className="text-primary">CA</strong>mera, <strong className="text-primary">MI</strong>krofon, dan <strong className="text-primary">LAN</strong>tikan Lokasi. Izin di luar daftar ini ditandai sebagai mencurigakan (UC-15).</p>
            <div className="flex flex-wrap gap-1.5">
              {daftarIzinDiperbolehkan.map((i) => (
                <span key={i} className="text-[10px] bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded-full tabular-nums">{i}</span>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-error mt-3 mb-1.5">Dilarang keras (ciri pinjol ilegal):</p>
            <div className="flex flex-wrap gap-1.5">
              {izinDilarang.map((i) => (
                <span key={i} className="text-[10px] bg-error-container text-on-error-container px-2 py-1 rounded-full tabular-nums">{i}</span>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <SectionTitle label="Riwayat" title="Pemeriksaan Terakhir" icon="history" right={<span className="text-[11px] text-on-surface-variant">{verifikasi.length} data</span>} />
            {verifikasi.length === 0 ? (
              <p className="text-xs text-on-surface-variant py-4 text-center">Belum ada riwayat verifikasi.</p>
            ) : (
              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
                {verifikasi.slice(0, 8).map((v) => (
                  <div key={v.idRiwayat} className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low px-3 py-2">
                    <div className="min-w-0"><p className="text-xs font-medium text-primary truncate">{v.namaAplikasi}</p><p className="text-[10px] text-on-surface-variant">{formatTanggal(v.tanggal)}</p></div>
                    <span className={`text-[10px] font-semibold shrink-0 ${v.statusLegal === "Legal" ? "text-on-tertiary-container" : "text-error"}`}>{v.statusLegal}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
