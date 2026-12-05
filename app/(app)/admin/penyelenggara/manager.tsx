"use client";

import { useState, useTransition } from "react";
import {
  aktifkanPenyelenggaraAction,
  nonaktifkanPenyelenggaraAction,
  simpanPenyelenggaraAction,
} from "@/lib/actions/admin";
import {
  Card,
  Field,
  SectionTitle,
  StatusPill,
  inputClass,
} from "@/components/ui";
import type { Penyelenggara } from "@/lib/types";

type FormState = {
  id: string;
  nama: string;
  namaAplikasi: string;
  nomorIzin: string;
  statusLegal: Penyelenggara["statusLegal"];
};

const kosong: FormState = {
  id: "",
  nama: "",
  namaAplikasi: "",
  nomorIzin: "",
  statusLegal: "Legal",
};

export function PenyelenggaraManager({
  data,
  peran,
}: {
  data: Penyelenggara[];
  peran: "Penyelenggara" | "OJK";
}) {
  const [form, setForm] = useState<FormState>(kosong);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [prosesId, setProsesId] = useState<string | null>(null);

  const mengedit = Boolean(form.id);
  const jumlahLegal = data.filter((p) => p.statusLegal === "Legal").length;
  const jumlahDicabut = data.filter((p) => p.statusLegal === "Ilegal").length;
  const jumlahMenunggu = data.filter(
    (p) => p.statusLegal === "Menunggu Verifikasi",
  ).length;

  function pilih(p: Penyelenggara) {
    setForm({
      id: p.idPenyelenggara,
      nama: p.nama,
      namaAplikasi: p.namaAplikasi,
      nomorIzin: p.nomorIzin,
      statusLegal: p.statusLegal,
    });
    setPesan(null);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setPesan(null);
    startTransition(async () => {
      const hasil = await simpanPenyelenggaraAction({
        idPenyelenggara: form.id || null,
        nama: form.nama,
        namaAplikasi: form.namaAplikasi,
        nomorIzin: form.nomorIzin,
        statusLegal: form.statusLegal,
      });
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
      if (hasil.ok) setForm(kosong);
    });
  }

  function ubahStatus(p: Penyelenggara) {
    setProsesId(p.idPenyelenggara);
    startTransition(async () => {
      const hasil =
        p.statusLegal === "Legal"
          ? await nonaktifkanPenyelenggaraAction(p.idPenyelenggara)
          : await aktifkanPenyelenggaraAction(p.idPenyelenggara);
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
      setProsesId(null);
    });
  }

  function labelStatus(status: Penyelenggara["statusLegal"]): string {
    if (status === "Legal") return "Cabut Izin";
    if (status === "Menunggu Verifikasi") return "Setujui";
    return "Aktifkan";
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-4">
        <Card className="p-5">
          <SectionTitle
            label={mengedit ? "Ubah Data" : "Registrasi"}
            title={mengedit ? "Edit Penyelenggara" : "Entri Penyelenggara"}
            icon={mengedit ? "edit" : "add_business"}
          />
          <form className="flex flex-col gap-3" onSubmit={submit} noValidate>
            <Field label="Nama Penyelenggara" icon="apartment">
              <input
                className={`${inputClass} pl-11`}
                placeholder="PT Contoh Fintech Nusantara"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
              />
            </Field>
            <Field label="Nama Aplikasi" icon="apps">
              <input
                className={`${inputClass} pl-11`}
                placeholder="Contoh: PinjamCepat"
                value={form.namaAplikasi}
                onChange={(e) =>
                  setForm({ ...form, namaAplikasi: e.target.value })
                }
              />
            </Field>
            <Field label="Nomor Izin OJK" icon="policy">
              <input
                className={`${inputClass} pl-11`}
                placeholder="POJK 10/2022/KMK-01"
                value={form.nomorIzin}
                onChange={(e) => setForm({ ...form, nomorIzin: e.target.value })}
              />
            </Field>
            {peran === "OJK" ? (
              <div className="flex flex-col gap-1">
                <label className="text-[13px] font-medium text-on-surface">
                  Status Izin
                </label>
                <select
                  className={inputClass}
                  value={form.statusLegal}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      statusLegal: e.target.value as Penyelenggara["statusLegal"],
                    })
                  }
                >
                  <option value="Legal">Berizin OJK</option>
                  <option value="Menunggu Verifikasi">
                    Menunggu Verifikasi
                  </option>
                  <option value="Ilegal">Izin Dicabut</option>
                </select>
              </div>
            ) : (
              <p className="text-[11px] text-on-surface-variant rounded-lg bg-surface-container-low px-3 py-2">
                Status izin hanya dapat diubah oleh OJK. Data baru berstatus
                Menunggu Verifikasi sampai disetujui OJK.
              </p>
            )}
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={pending}
                className="flex-1 bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-60 text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2"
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
                    setForm(kosong);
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
          <div className="p-4 border-b border-outline-variant/50 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-secondary">
                Daftar Terdaftar
              </span>
              <h3 className="font-display font-semibold text-primary">
                Penyelenggara
              </h3>
            </div>
            <span className="text-[10px] text-on-surface-variant bg-surface-container-low px-2.5 py-1.5 rounded-full">
              {jumlahLegal} legal • {jumlahDicabut} dicabut
              {jumlahMenunggu > 0 && <> • {jumlahMenunggu} menunggu</>}
            </span>
          </div>
          {data.length === 0 ? (
            <p className="p-6 text-sm text-on-surface-variant text-center">
              Belum ada penyelenggara terdaftar untuk akun ini.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">Penyelenggara</th>
                    <th className="px-3 py-2">Nomor Izin</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((p) => (
                    <tr
                      key={p.idPenyelenggara}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-3 py-2 tabular-nums text-[10px]">
                        {p.idPenyelenggara}
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-medium text-primary">
                          {p.nama}
                        </span>
                        <span className="block text-[10px] text-on-surface-variant">
                          {p.namaAplikasi}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-[10px] tabular-nums">
                        {p.nomorIzin}
                      </td>
                      <td className="px-3 py-2">
                        <StatusPill status={p.statusLegal} small />
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex flex-wrap items-center gap-1.5">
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
                          {peran === "OJK" && (
                            <button
                              type="button"
                              disabled={pending && prosesId === p.idPenyelenggara}
                              onClick={() => ubahStatus(p)}
                              className={`text-[10px] px-2 py-1 rounded-lg font-semibold inline-flex items-center gap-1 disabled:opacity-50 ${
                                p.statusLegal === "Legal"
                                  ? "bg-error-container text-on-error-container"
                                  : "bg-tertiary-fixed text-on-tertiary-fixed"
                              }`}
                            >
                              <span className="material-symbols-outlined text-[13px]">
                                {p.statusLegal === "Legal"
                                  ? "block"
                                  : p.statusLegal === "Menunggu Verifikasi"
                                    ? "verified"
                                    : "restart_alt"}
                              </span>
                              {labelStatus(p.statusLegal)}
                            </button>
                          )}
                        </div>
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
