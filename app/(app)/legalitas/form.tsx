"use client";

import { useState, useTransition } from "react";
import { verifikasiLegalitasAction } from "@/lib/actions/legalitas";
import {
  Card,
  EmptyState,
  Field,
  SectionTitle,
  StatusPill,
  inputClass,
} from "@/components/ui";
import { formatTanggal } from "@/lib/format";
import type { HasilVerifikasi } from "@/lib/types";

export function LegalitasForm() {
  const [nama, setNama] = useState("");
  const [izin, setIzin] = useState("");
  const [touched, setTouched] = useState(false);
  const [hasil, setHasil] = useState<HasilVerifikasi | null>(null);
  const [galat, setGalat] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!nama.trim()) return;
    setGalat("");
    const daftarIzin = izin
      .split(/[,\n]/)
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    startTransition(async () => {
      const respons = await verifikasiLegalitasAction({ nama, izin: daftarIzin });
      if (respons.ok && respons.data) {
        setHasil(respons.data);
      } else {
        setGalat(respons.pesan);
      }
    });
  }

  return (
    <>
      <Card className="p-5 sm:p-6">
        <SectionTitle
          label="Formulir Pemeriksaan"
          title="Data Aplikasi Pinjol"
          icon="travel_explore"
        />
        <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
          <Field
            label="Nama Penyelenggara / Aplikasi"
            hint="X(40) • wajib"
            icon="search"
            error={touched && !nama.trim() ? "Nama penyelenggara atau aplikasi wajib diisi." : undefined}
          >
            <input
              className={`${inputClass} pl-11`}
              placeholder="Contoh: Kredit Mega atau DanaCepat"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              maxLength={120}
            />
          </Field>
          <Field
            label="Daftar Izin yang Diminta Aplikasi"
            hint="Opsional — pisahkan dengan koma"
            icon="mobile_friendly"
          >
            <textarea
              className={`${inputClass} pl-11 min-h-20 resize-y`}
              placeholder="Contoh: INTERNET, CAMERA, READ_CONTACTS, READ_SMS"
              value={izin}
              onChange={(e) => setIzin(e.target.value)}
              maxLength={400}
            />
          </Field>

          {galat && (
            <div className="flex items-start gap-2 rounded-xl bg-error-container p-3 text-on-error-container">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <p className="text-xs">{galat}</p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">info</span>
              Kosongkan izin bila ingin pemeriksaan status saja.
            </p>
            <button
              type="submit"
              disabled={pending}
              className="bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-60 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm flex items-center gap-2 shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">fact_check</span>
              {pending ? "Memeriksa…" : "Periksa Legalitas"}
            </button>
          </div>
        </form>
      </Card>

      {hasil ? (
        <Card
          className={`p-5 sm:p-6 overflow-hidden border-l-4 ${
            hasil.statusLegal === "Legal"
              ? "border-on-tertiary-container"
              : hasil.statusLegal === "Menunggu Verifikasi"
                ? "border-secondary"
                : "border-error"
          }`}
        >
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
                Hasil Verifikasi • {formatTanggal(hasil.tanggal)}
              </span>
              <h3 className="font-display font-semibold text-lg text-primary mt-0.5">
                {hasil.namaAplikasi}
              </h3>
            </div>
            <StatusPill status={hasil.statusLegal} />
          </div>
          <div
            className={`rounded-xl p-4 flex items-start gap-3 ${
              hasil.statusLegal === "Legal"
                ? "bg-tertiary-fixed text-on-tertiary-fixed"
                : hasil.statusLegal === "Menunggu Verifikasi"
                  ? "bg-secondary-fixed text-on-secondary-fixed"
                  : "bg-error-container text-on-error-container"
            }`}
          >
            <span className="material-symbols-outlined text-[22px] shrink-0">
              {hasil.statusLegal === "Legal"
                ? "verified"
                : hasil.statusLegal === "Menunggu Verifikasi"
                  ? "schedule"
                  : "warning"}
            </span>
            <p className="text-xs leading-relaxed">{hasil.peringatan}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            <div className="bg-surface-container-low rounded-lg p-3">
              <p className="text-[10px] text-on-surface-variant">ID Riwayat</p>
              <p className="text-sm font-semibold text-primary tabular-nums">
                {hasil.idRiwayat}
              </p>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3">
              <p className="text-[10px] text-on-surface-variant">Status Izin</p>
              <p className="text-sm font-semibold text-primary">{hasil.statusLegal}</p>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3">
              <p className="text-[10px] text-on-surface-variant">Izin Mencurigakan</p>
              <p className="text-sm font-semibold text-primary">
                {hasil.izinMencurigakan.length
                  ? `${hasil.izinMencurigakan.length} izin`
                  : "Tidak ada"}
              </p>
            </div>
          </div>
          {hasil.izinMencurigakan.length > 0 && (
            <div className="mt-3">
              <p className="text-[11px] font-semibold text-error mb-1.5">
                Izin mencurigakan terdeteksi:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {hasil.izinMencurigakan.map((i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-error-container text-on-error-container px-2 py-1 rounded-full font-medium"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Card>
      ) : (
        <Card>
          <EmptyState
            icon="search_off"
            title="Belum ada pemeriksaan"
            description="Masukkan nama aplikasi pinjol di atas untuk melihat status legalitas dan peringatan keamanannya."
          />
        </Card>
      )}
    </>
  );
}
