"use client";

import { useState, useTransition } from "react";
import { simpanProdukAction } from "@/lib/actions/admin";
import {
  Card,
  Field,
  SectionTitle,
  inputClass,
} from "@/components/ui";
import { formatRupiah } from "@/lib/format";
import type { Penyelenggara, ProdukPinjaman } from "@/lib/types";

type FormState = {
  id: string;
  idPenyelenggara: string;
  namaProduk: string;
  bunga: string;
  biaya: string;
  tenorMaks: string;
  plafon: string;
};

export function ProdukManager({
  data,
  penyelenggara,
}: {
  data: ProdukPinjaman[];
  penyelenggara: Penyelenggara[];
}) {
  const buatKosong = (): FormState => ({
    id: "",
    idPenyelenggara: penyelenggara[0]?.idPenyelenggara ?? "",
    namaProduk: "",
    bunga: "",
    biaya: "",
    tenorMaks: "",
    plafon: "",
  });

  const [form, setForm] = useState<FormState>(buatKosong);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const mengedit = Boolean(form.id);

  function pilih(p: ProdukPinjaman) {
    setForm({
      id: p.idProduk,
      idPenyelenggara: p.idPenyelenggara,
      namaProduk: p.namaProduk,
      bunga: String(p.bunga),
      biaya: String(p.biaya),
      tenorMaks: String(p.tenorMaks),
      plafon: String(p.plafon),
    });
    setPesan(null);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setPesan(null);
    startTransition(async () => {
      const hasil = await simpanProdukAction({
        idProduk: form.id || null,
        idPenyelenggara: form.idPenyelenggara,
        namaProduk: form.namaProduk,
        bunga: Number(form.bunga) || 0,
        biaya: Number(form.biaya) || 0,
        tenorMaks: Number(form.tenorMaks) || 0,
        plafon: Number(form.plafon) || 0,
      });
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
      if (hasil.ok) setForm(buatKosong());
    });
  }

  const angka = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.value.replace(/\D/g, "").slice(0, 12),
    }));

  const namaPenyelenggara = (id: string) =>
    penyelenggara.find((p) => p.idPenyelenggara === id)?.nama ?? "—";

  if (penyelenggara.length === 0) {
    return (
      <Card>
        <p className="p-6 text-sm text-on-surface-variant text-center">
          Daftarkan penyelenggara terlebih dahulu sebelum menambahkan produk.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-4">
        <Card className="p-5">
          <SectionTitle
            label={mengedit ? "Ubah Produk" : "Registrasi"}
            title={mengedit ? "Edit Produk Pinjaman" : "Entri Produk Pinjaman"}
            icon={mengedit ? "edit" : "add_card"}
          />
          <form className="flex flex-col gap-3" onSubmit={submit} noValidate>
            <div className="flex flex-col gap-1">
              <label className="text-[13px] font-medium text-on-surface">
                Penyelenggara
              </label>
              <select
                className={inputClass}
                value={form.idPenyelenggara}
                onChange={(e) =>
                  setForm({ ...form, idPenyelenggara: e.target.value })
                }
              >
                {penyelenggara.map((p) => (
                  <option key={p.idPenyelenggara} value={p.idPenyelenggara}>
                    {p.nama} — {p.statusLegal}
                  </option>
                ))}
              </select>
            </div>
            <Field label="Nama Produk" icon="label">
              <input
                className={`${inputClass} pl-11`}
                placeholder="Contoh: Pinjaman Fleksi"
                value={form.namaProduk}
                onChange={(e) =>
                  setForm({ ...form, namaProduk: e.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Bunga (%/tahun)" icon="percent">
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  placeholder="12"
                  value={form.bunga}
                  onChange={angka("bunga")}
                />
              </Field>
              <Field label="Biaya (Rp)" icon="payments">
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  placeholder="25000"
                  value={form.biaya}
                  onChange={angka("biaya")}
                />
              </Field>
              <Field label="Tenor Maks (bln)" icon="calendar_month">
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  placeholder="12"
                  value={form.tenorMaks}
                  onChange={angka("tenorMaks")}
                />
              </Field>
              <Field label="Plafon (Rp)" icon="request_quote">
                <input
                  className={`${inputClass} pl-11 tabular-nums`}
                  inputMode="numeric"
                  placeholder="50000000"
                  value={form.plafon}
                  onChange={angka("plafon")}
                />
              </Field>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={pending}
                className="flex-1 bg-secondary text-on-secondary disabled:opacity-60 text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  save
                </span>
                {pending ? "Menyimpan…" : mengedit ? "Simpan Perubahan" : "Simpan"}
              </button>
              {mengedit && (
                <button
                  type="button"
                  onClick={() => {
                    setForm(buatKosong());
                    setPesan(null);
                  }}
                  className="px-4 py-3 rounded-xl text-sm font-medium bg-surface-container-low text-on-surface-variant"
                >
                  Batal
                </button>
              )}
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
          </form>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <Card className="overflow-hidden">
          <div className="p-4 border-b border-outline-variant/50">
            <span className="text-[10px] uppercase tracking-widest text-secondary">
              Daftar Produk
            </span>
            <h3 className="font-display font-semibold text-primary">
              Produk Pinjaman Terdaftar
            </h3>
          </div>
          {data.length === 0 ? (
            <p className="p-6 text-sm text-on-surface-variant text-center">
              Belum ada produk. Tambahkan produk agar dapat muncul di
              rekomendasi pengguna.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-low text-[10px] uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">Produk</th>
                    <th className="px-3 py-2">Bunga</th>
                    <th className="px-3 py-2">Biaya</th>
                    <th className="px-3 py-2">Tenor</th>
                    <th className="px-3 py-2">Plafon</th>
                    <th className="px-3 py-2">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((p) => (
                    <tr
                      key={p.idProduk}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-3 py-2 tabular-nums text-[10px]">
                        {p.idProduk}
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-medium text-primary">
                          {p.namaProduk}
                        </span>
                        <span className="block text-[10px] text-on-surface-variant">
                          {namaPenyelenggara(p.idPenyelenggara)}
                        </span>
                      </td>
                      <td className="px-3 py-2 tabular-nums">{p.bunga}%</td>
                      <td className="px-3 py-2 tabular-nums">
                        {formatRupiah(p.biaya)}
                      </td>
                      <td className="px-3 py-2 tabular-nums">
                        {p.tenorMaks} bln
                      </td>
                      <td className="px-3 py-2 tabular-nums">
                        {formatRupiah(p.plafon)}
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => pilih(p)}
                          className="text-[10px] bg-surface-container-low text-on-surface-variant px-2 py-1 rounded-lg font-semibold inline-flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[13px]">
                            edit
                          </span>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
