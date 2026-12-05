"use client";

import { useState, useTransition } from "react";
import { simpanProfilAction } from "@/lib/actions/profil";
import { hitungCicilanBulanan } from "@/lib/logic";
import { Card, Field, SectionTitle, inputClass } from "@/components/ui";
import { formatRupiah } from "@/lib/format";
import type { ProfilPinjaman, ProfilRisiko } from "@/lib/types";

const defaultProfil = {
  penghasilan: "8500000",
  pengeluaran: "4200000",
  jumlahPinjaman: "10000000",
  tenor: "12",
  profilRisiko: "Sedang" as ProfilRisiko,
};

export function ProfilForm({
  terverifikasi,
  awal,
  acuan,
}: {
  terverifikasi: boolean;
  awal: ProfilPinjaman | null;
  acuan: { nama: string; bunga: number; biaya: number } | null;
}) {
  const [form, setForm] = useState(
    awal
      ? {
          penghasilan: String(awal.penghasilan),
          pengeluaran: String(awal.pengeluaran),
          jumlahPinjaman: String(awal.jumlahPinjaman),
          tenor: String(awal.tenor),
          profilRisiko: awal.profilRisiko,
        }
      : defaultProfil,
  );
  const [touched, setTouched] = useState(false);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const angka = (v: string) => Number(v.replace(/\D/g, "")) || 0;
  const penghasilan = angka(form.penghasilan);
  const pengeluaran = angka(form.pengeluaran);
  const jumlah = angka(form.jumlahPinjaman);
  const tenor = angka(form.tenor);
  const sisa = penghasilan - pengeluaran;
  const cicilan = acuan
    ? hitungCicilanBulanan(acuan, jumlah, tenor)
    : tenor > 0
      ? Math.round(jumlah / tenor)
      : 0;
  const rasio =
    penghasilan > 0 ? Math.round((cicilan / penghasilan) * 100) : 0;

  const errors = {
    penghasilan:
      penghasilan < 100000 ? "Penghasilan minimal Rp100.000 per bulan." : "",
    pengeluaran:
      pengeluaran < 0 || (pengeluaran >= penghasilan && penghasilan > 0)
        ? "Pengeluaran harus lebih kecil dari penghasilan."
        : "",
    jumlahPinjaman:
      jumlah < 100000 ? "Jumlah pinjaman minimal Rp100.000." : "",
    tenor: tenor < 1 || tenor > 36 ? "Tenor harus antara 1 sampai 36 bulan." : "",
  };
  const valid = Object.values(errors).every((e) => !e);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setPesan(null);
    startTransition(async () => {
      const hasil = await simpanProfilAction({
        penghasilan,
        pengeluaran,
        jumlahPinjaman: jumlah,
        tenor,
        profilRisiko: form.profilRisiko,
      });
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
    });
  }

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-7">
        <Card className="p-5 sm:p-6">
          <SectionTitle
            label="Data Keuangan & Kebutuhan"
            title="Formulir Profil Pinjaman"
            icon="person_outline"
          />
          <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Penghasilan per Bulan (Rp)"
                icon="payments"
                hint="9(9)"
                error={touched ? errors.penghasilan : undefined}
              >
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  value={form.penghasilan}
                  onChange={(e) => update("penghasilan", e.target.value.replace(/\D/g, ""))}
                  placeholder="8500000"
                />
              </Field>
              <Field
                label="Pengeluaran per Bulan (Rp)"
                icon="receipt_long"
                hint="9(9)"
                error={touched ? errors.pengeluaran : undefined}
              >
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  value={form.pengeluaran}
                  onChange={(e) => update("pengeluaran", e.target.value.replace(/\D/g, ""))}
                  placeholder="4200000"
                />
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Jumlah Pinjaman (Rp)"
                icon="request_quote"
                hint="9(9)"
                error={touched ? errors.jumlahPinjaman : undefined}
              >
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  value={form.jumlahPinjaman}
                  onChange={(e) => update("jumlahPinjaman", e.target.value.replace(/\D/g, ""))}
                  placeholder="10000000"
                />
              </Field>
              <Field
                label="Tenor (Bulan)"
                icon="calendar_month"
                hint="9(2)"
                error={touched ? errors.tenor : undefined}
              >
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  maxLength={2}
                  value={form.tenor}
                  onChange={(e) =>
                    update("tenor", e.target.value.replace(/\D/g, "").slice(0, 2))
                  }
                  placeholder="12"
                />
              </Field>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-on-surface">
                Profil Toleransi Risiko
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { v: "Rendah", t: "Konservatif", d: "≤ 25% penghasilan", i: "shield" },
                  { v: "Sedang", t: "Moderat", d: "Standar OJK 30%", i: "balance" },
                  { v: "Tinggi", t: "Agresif", d: "≤ 45% penghasilan", i: "trending_up" },
                ] as const).map((o) => (
                  <button
                    type="button"
                    key={o.v}
                    onClick={() => update("profilRisiko", o.v)}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      form.profilRisiko === o.v
                        ? "border-secondary bg-secondary-fixed ring-1 ring-secondary"
                        : "border-outline-variant bg-surface-container-lowest hover:border-secondary"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      {o.i}
                    </span>
                    <p className="text-[12px] font-semibold text-primary mt-1">{o.t}</p>
                    <p className="text-[10px] text-on-surface-variant">{o.d}</p>
                  </button>
                ))}
              </div>
            </div>

            {pesan && (
              <div
                className={`flex items-start gap-2 rounded-xl p-3 ${
                  pesan.ok
                    ? "bg-tertiary-fixed text-on-tertiary-fixed"
                    : "bg-error-container text-on-error-container"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {pesan.ok ? "check_circle" : "error"}
                </span>
                <p className="text-xs">{pesan.teks}</p>
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="submit"
                disabled={pending || !terverifikasi}
                title={!terverifikasi ? "Verifikasi identitas terlebih dahulu" : undefined}
                className="bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-50 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm hover:shadow-md flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                {pending ? "Menyimpan…" : "Simpan Profil"}
              </button>
              {!terverifikasi && (
                <span className="text-[11px] text-error">
                  Verifikasi identitas diperlukan sebelum menyimpan.
                </span>
              )}
            </div>
          </form>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <Card className="p-5">
          <SectionTitle label="Panduan Singkat" title="Alur Verifikasi 3 Langkah" icon="route" />
          <div className="flex flex-col gap-2">
            {[
              { n: 1, t: "Validasi Identitas Dasar", d: "Cocokkan email dan nomor ponsel Anda.", done: terverifikasi },
              { n: 2, t: "Profil & Kebutuhan Pinjaman", d: "Tentukan nominal, tenor, dan kemampuan bayar.", done: !!awal },
              { n: 3, t: "Rekomendasi Pinjol Legal OJK", d: "Dapatkan produk pinjaman legal sesuai profil Anda.", done: false },
            ].map((s) => (
              <div
                key={s.n}
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  s.done ? "bg-tertiary-fixed" : "bg-surface-container-low"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                    s.done
                      ? "bg-on-tertiary-container text-white"
                      : "bg-surface-container-high text-primary"
                  }`}
                >
                  {s.done ? "✓" : s.n}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-primary">{s.t}</p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle label="Pratinjau Real-Time" title="Ringkasan Kemampuan Bayar" icon="monitoring" />
          <div className="flex flex-col gap-2.5">
            {[
              { l: "Sisa penghasilan", v: formatRupiah(sisa), ok: sisa > 0 },
              { l: "Rasio cicilan / penghasilan", v: `${rasio}%`, ok: rasio <= 30 },
              {
                l: "Estimasi cicilan / bulan",
                v: formatRupiah(cicilan),
                ok: cicilan <= penghasilan * 0.3,
              },
            ].map((x) => (
              <div
                key={x.l}
                className="flex items-center justify-between rounded-lg bg-surface-container-low px-3 py-2"
              >
                <span className="text-xs text-on-surface-variant">{x.l}</span>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    x.ok ? "text-on-tertiary-container" : "text-error"
                  }`}
                >
                  {x.v}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-on-surface-variant mt-3 leading-relaxed">
            Sistem merekomendasikan cicilan maksimal 30% dari penghasilan bulanan sesuai
            prinsip kemampuan bayar.
            {acuan && (
              <>
                {" "}
                Estimasi memakai produk unggulan {acuan.nama} (bunga{" "}
                {acuan.bunga}% per tahun, biaya {formatRupiah(acuan.biaya)}).
              </>
            )}
          </p>
        </Card>
      </div>
    </div>
  );
}
