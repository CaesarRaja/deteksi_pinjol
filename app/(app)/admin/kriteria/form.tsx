"use client";

import { useState, useTransition } from "react";
import { simpanKriteriaAction } from "@/lib/actions/admin";
import { Card, SectionTitle, inputClass } from "@/components/ui";
import type { Kriteria } from "@/lib/types";

export function KriteriaForm({ awal }: { awal: Kriteria[] }) {
  const [form, setForm] = useState<Kriteria[]>(awal.map((k) => ({ ...k })));
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const total = form.reduce((s, k) => s + (Number(k.bobot) || 0), 0);
  const valid = Math.abs(total - 100) < 0.001;

  function ubah(index: number, patch: Partial<Kriteria>) {
    setForm((f) => f.map((k, i) => (i === index ? { ...k, ...patch } : k)));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setPesan(null);
    startTransition(async () => {
      const hasil = await simpanKriteriaAction(form);
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
    });
  }

  return (
    <Card className="p-5">
      <SectionTitle
        label="Kalibrasi Bobot"
        title="Kriteria Penilaian"
        icon="tune"
        right={
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full tabular-nums ${
              valid
                ? "bg-tertiary-fixed text-on-tertiary-fixed"
                : "bg-error-container text-on-error-container"
            }`}
          >
            {total}% / 100%
          </span>
        }
      />
      <form className="flex flex-col gap-3" onSubmit={submit} noValidate>
        <div className="grid grid-cols-[1fr_1.2fr_90px_100px] gap-2 text-[10px] uppercase tracking-wide text-on-surface-variant px-2">
          <span>ID</span>
          <span>Nama Kriteria</span>
          <span>Bobot (%)</span>
          <span>Arah</span>
        </div>
        {form.map((k, i) => (
          <div
            key={k.idKriteria}
            className="grid grid-cols-[1fr_1.2fr_90px_100px] gap-2 items-center"
          >
            <input
              className={`${inputClass} py-2 text-xs tabular-nums`}
              value={k.idKriteria}
              readOnly
              title="ID kriteria tidak dapat diubah"
            />
            <input
              className={`${inputClass} py-2 text-xs`}
              value={k.nama}
              onChange={(e) => ubah(i, { nama: e.target.value })}
            />
            <input
              className={`${inputClass} py-2 text-xs tabular-nums`}
              inputMode="numeric"
              value={k.bobot}
              onChange={(e) =>
                ubah(i, {
                  bobot: Number(e.target.value.replace(/[^\d.]/g, "")) || 0,
                })
              }
            />
            <select
              className={`${inputClass} py-2 text-xs`}
              value={k.arah}
              onChange={(e) =>
                ubah(i, { arah: e.target.value as "cost" | "benefit" })
              }
            >
              <option value="cost">Cost</option>
              <option value="benefit">Benefit</option>
            </select>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-lg bg-surface-container-low px-3 py-2">
          <span className="text-xs text-on-surface-variant">Total Bobot</span>
          <span
            className={`font-display font-bold text-sm tabular-nums ${
              valid ? "text-on-tertiary-container" : "text-error"
            }`}
          >
            {total}%
          </span>
        </div>

        {pesan && (
          <p
            className={`text-[11px] rounded-lg px-3 py-2 ${
              pesan.ok
                ? "bg-tertiary-fixed text-on-tertiary-fixed"
                : "bg-error-container text-on-error-container"
            }`}
          >
            {pesan.teks}
          </p>
        )}

        <button
          type="submit"
          disabled={pending || !valid}
          className="w-full bg-secondary disabled:opacity-50 text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">save</span>
          {pending ? "Menyimpan…" : "Simpan Kriteria & Bobot"}
        </button>
      </form>
    </Card>
  );
}
