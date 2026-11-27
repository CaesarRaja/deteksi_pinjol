"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { PageHeader, Card, SectionTitle, Field, inputClass, StatusPill } from "@/components/ui";
import { formatRupiah } from "@/lib/data";
import type { Kriteria, Penyelenggara, ProdukPinjaman } from "@/lib/types";

type Tab = "penyelenggara" | "produk" | "kriteria";

export default function AdminPortalPage() {
  const {
    penyelenggara, produk, kriteria, simpanPenyelenggara, simpanProduk,
    perbaruiKriteria, nonaktifkan,
  } = useStore();
  const [tab, setTab] = useState<Tab>("penyelenggara");
  const [pesan, setPesan] = useState("");

  const aktif = penyelenggara.filter((p) => p.statusLegal === "Legal").length;
  const dicabut = penyelenggara.length - aktif;

  return (
    <>
      <PageHeader kode="UC-07 • UC-08 • UC-09" badge="Portal Regulasi OJK"
        title="Portal Penyelenggara & OJK"
        description="Pusat pengelolaan data penyelenggara fintech lending berizin, registrasi produk pinjaman legal, serta kalibrasi bobot kriteria penilaian sesuai ketentuan Otoritas Jasa Keuangan.">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">verified_user</span>
          Sinkronisasi POJK No. 10/POJK.05/2022
        </span>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { l: "Penyelenggara Aktif", v: aktif, c: "text-primary", i: "account_balance" },
          { l: "Izin Dicabut (UC-09)", v: dicabut, c: "text-error", i: "block" },
          { l: "Produk Terdaftar", v: produk.length, c: "text-on-tertiary-container", i: "inventory_2" },
          { l: "Kriteria Penilaian", v: kriteria.length, c: "text-secondary", i: "tune" },
        ].map((s) => (
          <Card key={s.l} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">{s.l}</span>
              <span className={`material-symbols-outlined text-[18px] ${s.c}`}>{s.i}</span>
            </div>
            <p className={`font-display font-bold text-2xl mt-1 ${s.c}`}>{s.v}</p>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-surface-container-low p-1 mb-5 overflow-x-auto">
        {([
          { id: "penyelenggara", n: "1", label: "Data Penyelenggara", icon: "checklist" },
          { id: "produk", n: "2", label: "Produk Pinjaman", icon: "work" },
          { id: "kriteria", n: "3", label: "Kriteria & Bobot OJK", icon: "tune" },
        ] as const).map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id); setPesan(""); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${tab === t.id ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant hover:text-primary"}`}>
            <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
            {t.n}. {t.label}
          </button>
        ))}
      </div>

      {tab === "penyelenggara" && <PenyelenggaraTab simpan={simpanPenyelenggara} nonaktifkan={nonaktifkan} data={penyelenggara} pesan={pesan} setPesan={setPesan} />}
      {tab === "produk" && <ProdukTab simpan={simpanProduk} data={produk} penyelenggara={penyelenggara} pesan={pesan} setPesan={setPesan} />}
      {tab === "kriteria" && <KriteriaTab data={kriteria} simpan={perbaruiKriteria} pesan={pesan} setPesan={setPesan} />}
    </>
  );
}

function PenyelenggaraTab({
  simpan, nonaktifkan, data, pesan, setPesan,
}: {
  simpan: (p: Penyelenggara) => void;
  nonaktifkan: (id: string) => boolean;
  data: Penyelenggara[];
  pesan: string;
  setPesan: (s: string) => void;
}) {
  const [form, setForm] = useState({ id: "", nama: "", izin: "", status: "Legal" as "Legal" | "Ilegal" });
  const daftarResmi = data; // in v1.0 validation uses the OJK-maintained list in state

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const cocok = daftarResmi.some(
      (p) => p.nama.toLowerCase() === form.nama.trim().toLowerCase() || p.nomorIzin.toLowerCase() === form.izin.trim().toLowerCase(),
    );
    if (!form.id || !form.nama || !form.izin) {
      setPesan("Data belum lengkap. Lengkapi semua field yang wajib diisi.");
      return;
    }
    if (!cocok) {
      setPesan("Data ditolak: nama atau nomor izin tidak sesuai daftar resmi OJK.");
      return;
    }
    simpan({ idPenyelenggara: form.id, nama: form.nama, namaAplikasi: form.nama, nomorIzin: form.izin, statusLegal: form.status });
    setPesan("Penyelenggara berhasil disimpan dan divalidasi OJK.");
    setForm({ id: "", nama: "", izin: "", status: "Legal" });
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-4">
        <Card className="p-5">
          <SectionTitle label="UC-07 • Registrasi" title="Entri Penyelenggara" icon="add_business" />
          <form className="flex flex-col gap-3" onSubmit={submit} noValidate>
            <Field label="ID Penyelenggara" icon="fingerprint"><input className={`${inputClass} pl-11`} placeholder="Contoh: PJL-2025-099" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} /></Field>
            <Field label="Nama Penyelenggara" icon="apartment"><input className={`${inputClass} pl-11`} placeholder="Contoh: PT Contoh Fintech Nusantara" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} /></Field>
            <Field label="Nomor Izin OJK" icon="policy"><input className={`${inputClass} pl-11`} placeholder="Contoh: KEP-XX/D.05/2025" value={form.izin} onChange={(e) => setForm({ ...form, izin: e.target.value })} /></Field>
            <div className="flex flex-col gap-1">
              <label className="text-[13px] font-medium">Status Legal</label>
              <select className={inputClass} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "Legal" | "Ilegal" })}>
                <option value="Legal">Berizin OJK</option><option value="Ilegal">Izin Dicabut</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-secondary hover:bg-on-secondary-fixed-variant text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[18px]">save</span>Simpan Penyelenggara
            </button>
            {pesan && <p className={`text-[11px] rounded-lg px-3 py-2 ${pesan.includes("ditolak") || pesan.includes("belum") ? "bg-error-container text-on-error-container" : "bg-tertiary-fixed text-on-tertiary-fixed"}`}>{pesan}</p>}
          </form>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <Card className="overflow-hidden">
          <div className="p-4 border-b border-outline-variant/50 flex flex-wrap items-center justify-between gap-2">
            <div><span className="text-[10px] uppercase tracking-widest text-secondary">UC-09 • Pengawasan</span><h3 className="font-display font-semibold text-primary">Daftar Penyelenggara Terdaftar</h3></div>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-on-surface-variant bg-surface-container-low px-2.5 py-1.5 rounded-full"><span className="material-symbols-outlined text-[14px]">notifications_off</span>Klik Nonaktifkan untuk pencabutan izin OJK</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
                <tr><th className="px-3 py-2">ID</th><th className="px-3 py-2">Nama Penyelenggara</th><th className="px-3 py-2">Nomor Izin OJK</th><th className="px-3 py-2">Status Legal</th><th className="px-3 py-2">Aksi (UC-09)</th></tr>
              </thead>
              <tbody>
                {data.map((p) => (
                  <tr key={p.idPenyelenggara} className="border-t border-outline-variant/40">
                    <td className="px-3 py-2 tabular-nums text-[10px]">{p.idPenyelenggara}</td>
                    <td className="px-3 py-2 font-medium">{p.nama}</td>
                    <td className="px-3 py-2 text-[10px] tabular-nums">{p.nomorIzin}</td>
                    <td className="px-3 py-2"><StatusPill status={p.statusLegal} small /></td>
                    <td className="px-3 py-2">
                      {p.statusLegal === "Legal" ? (
                        <button onClick={() => { const ok = nonaktifkan(p.idPenyelenggara); setPesan(ok ? `Izin ${p.nama} telah dicabut.` : "Data tidak ditemukan."); }}
                          className="text-[10px] bg-error-container text-on-error-container px-2 py-1 rounded-lg font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[13px]">block</span>Nonaktifkan
                        </button>
                      ) : <span className="text-[10px] text-on-surface-variant">Telah Dinonaktifkan</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pesan && <div className="px-4 py-2 border-t border-outline-variant/40 text-[11px] text-on-surface-variant">{pesan}</div>}
        </Card>
      </div>
    </div>
  );
}

function ProdukTab({
  simpan, data, penyelenggara, pesan, setPesan,
}: {
  simpan: (p: ProdukPinjaman) => void;
  data: ProdukPinjaman[];
  penyelenggara: Penyelenggara[];
  pesan: string;
  setPesan: (s: string) => void;
}) {
  const [form, setForm] = useState({ id: "", idPenyelenggara: penyelenggara[0]?.idPenyelenggara ?? "", nama: "", bunga: "", biaya: "", tenor: "", plafon: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.id || !form.nama || !form.bunga || !form.plafon) { setPesan("Data belum lengkap. Lengkapi field wajib."); return; }
    simpan({ idProduk: form.id, idPenyelenggara: form.idPenyelenggara, namaProduk: form.nama, bunga: Number(form.bunga), biaya: Number(form.biaya) || 0, tenorMaks: Number(form.tenor) || 12, plafon: Number(form.plafon) });
    setPesan("Produk pinjaman berhasil disimpan.");
    setForm({ id: "", idPenyelenggara: penyelenggara[0]?.idPenyelenggara ?? "", nama: "", bunga: "", biaya: "", tenor: "", plafon: "" });
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-4">
        <Card className="p-5">
          <SectionTitle label="UC-07 • Registrasi" title="Entri Produk Pinjaman" icon="add_card" />
          <form className="flex flex-col gap-3" onSubmit={submit} noValidate>
            <Field label="ID Produk" icon="fingerprint"><input className={`${inputClass} pl-11`} placeholder="Contoh: 20007" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} /></Field>
            <div className="flex flex-col gap-1"><label className="text-[13px] font-medium">ID Penyelenggara</label><select className={inputClass} value={form.idPenyelenggara} onChange={(e) => setForm({ ...form, idPenyelenggara: e.target.value })}>{penyelenggara.map((p) => <option key={p.idPenyelenggara} value={p.idPenyelenggara}>{p.nama}</option>)}</select></div>
            <Field label="Nama Produk" icon="label"><input className={`${inputClass} pl-11`} placeholder="Contoh: Pinjaman Fleksi" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Bunga (%)" icon="percent"><input className={`${inputClass} pl-11 tabular-nums`} inputMode="numeric" placeholder="12" value={form.bunga} onChange={(e) => setForm({ ...form, bunga: e.target.value.replace(/\D/g, "") })} /></Field>
              <Field label="Biaya (Rp)" icon="payments"><input className={`${inputClass} pl-11 tabular-nums`} inputMode="numeric" placeholder="25000" value={form.biaya} onChange={(e) => setForm({ ...form, biaya: e.target.value.replace(/\D/g, "") })} /></Field>
              <Field label="Tenor Maks (Bln)" icon="calendar_month"><input className={`${inputClass} pl-11 tabular-nums`} inputMode="numeric" placeholder="12" value={form.tenor} onChange={(e) => setForm({ ...form, tenor: e.target.value.replace(/\D/g, "").slice(0, 2) })} /></Field>
              <Field label="Plafon (Rp)" icon="request_quote"><input className={`${inputClass} pl-11 tabular-nums`} inputMode="numeric" placeholder="50000000" value={form.plafon} onChange={(e) => setForm({ ...form, plafon: e.target.value.replace(/\D/g, "") })} /></Field>
            </div>
            <button type="submit" className="w-full bg-secondary text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2"><span className="material-symbols-outlined text-[18px]">save</span>Simpan Produk</button>
            {pesan && <p className="text-[11px] bg-tertiary-fixed text-on-tertiary-fixed rounded-lg px-3 py-2">{pesan}</p>}
          </form>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-8">
        <Card className="overflow-hidden">
          <div className="p-4 border-b border-outline-variant/50"><span className="text-[10px] uppercase tracking-widest text-secondary">Daftar Produk</span><h3 className="font-display font-semibold text-primary">Produk Pinjaman Terdaftar</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-container-low text-[10px] uppercase text-on-surface-variant"><tr><th className="px-3 py-2">ID</th><th className="px-3 py-2">Nama Produk</th><th className="px-3 py-2">Bunga</th><th className="px-3 py-2">Biaya</th><th className="px-3 py-2">Tenor</th><th className="px-3 py-2">Plafon</th></tr></thead>
              <tbody>
                {data.map((p) => {
                  const prov = penyelenggara.find((x) => x.idPenyelenggara === p.idPenyelenggara);
                  return (
                    <tr key={p.idProduk} className="border-t border-outline-variant/40">
                      <td className="px-3 py-2 tabular-nums text-[10px]">{p.idProduk}</td>
                      <td className="px-3 py-2 font-medium">{p.namaProduk}<span className="block text-[10px] text-on-surface-variant font-normal">{prov?.nama}</span></td>
                      <td className="px-3 py-2 tabular-nums">{p.bunga}%</td>
                      <td className="px-3 py-2 tabular-nums">{formatRupiah(p.biaya)}</td>
                      <td className="px-3 py-2 tabular-nums">{p.tenorMaks} bln</td>
                      <td className="px-3 py-2 tabular-nums">{formatRupiah(p.plafon)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

function KriteriaTab({
  data, simpan, pesan, setPesan,
}: {
  data: Kriteria[];
  simpan: (k: Kriteria[]) => void;
  pesan: string;
  setPesan: (s: string) => void;
}) {
  const [form, setForm] = useState(data.map((k) => ({ ...k })));
  const total = form.reduce((s, k) => s + (Number(k.bobot) || 0), 0);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (total !== 100) { setPesan("Total bobot harus exactly 100%. Saat ini: " + total + "%."); return; }
    simpan(form.map((k) => ({ ...k, bobot: Number(k.bobot) })));
    setPesan("Kriteria dan bobot berhasil diperbarui sesuai ketentuan OJK.");
  }

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-7">
        <Card className="p-5">
          <SectionTitle label="UC-08 • Kalibrasi" title="Kriteria & Bobot Penilaian" icon="tune" />
          <form onSubmit={submit} className="flex flex-col gap-3">
            <div className="grid grid-cols-[1fr_1fr_100px_90px] gap-2 text-[10px] uppercase tracking-wide text-on-surface-variant px-2">
              <span>ID</span><span>Nama Kriteria</span><span>Bobot (%)</span><span>Arah</span>
            </div>
            {form.map((k, i) => (
              <div key={k.idKriteria} className="grid grid-cols-[1fr_1fr_100px_90px] gap-2 items-center">
                <input className={`${inputClass} py-2 text-xs tabular-nums`} value={k.idKriteria} onChange={(e) => { const f = [...form]; f[i] = { ...k, idKriteria: e.target.value }; setForm(f); }} />
                <input className={`${inputClass} py-2 text-xs`} value={k.nama} onChange={(e) => { const f = [...form]; f[i] = { ...k, nama: e.target.value }; setForm(f); }} />
                <input className={`${inputClass} py-2 text-xs tabular-nums`} inputMode="numeric" value={k.bobot} onChange={(e) => { const f = [...form]; f[i] = { ...k, bobot: Number(e.target.value.replace(/\D/g, "")) }; setForm(f); }} />
                <select className={`${inputClass} py-2 text-xs`} value={k.arah} onChange={(e) => { const f = [...form]; f[i] = { ...k, arah: e.target.value as "cost" | "benefit" }; setForm(f); }}>
                  <option value="cost">Cost</option><option value="benefit">Benefit</option>
                </select>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-lg bg-surface-container-low px-3 py-2">
              <span className="text-xs text-on-surface-variant">Total Bobot</span>
              <span className={`font-display font-bold text-sm tabular-nums ${total === 100 ? "text-on-tertiary-container" : "text-error"}`}>{total}%</span>
            </div>
            <button type="submit" className="w-full bg-secondary text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2"><span className="material-symbols-outlined text-[18px]">save</span>Simpan Kriteria & Bobot</button>
            {pesan && <p className={`text-[11px] rounded-lg px-3 py-2 ${total === 100 ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-error-container text-on-error-container"}`}>{pesan}</p>}
          </form>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-5">
        <Card className="p-5">
          <SectionTitle label="Penjelasan" title="Arah Kriteria" icon="info" />
          <div className="flex flex-col gap-2 text-xs text-on-surface-variant">
            <p><strong className="text-primary">Cost</strong> — semakin kecil nilainya, semakin baik (contoh: bunga, biaya).</p>
            <p><strong className="text-primary">Benefit</strong> — semakin besar nilainya, semakin baik (contoh: tenor, plafon).</p>
            <p>Nilai akhir dihitung dengan metode SAW dan diskalakan 0–100.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
