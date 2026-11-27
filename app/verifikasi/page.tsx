"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store";
import { PageHeader, Card, SectionTitle, Field, inputClass, StatusPill } from "@/components/ui";

export default function VerifikasiPage() {
  const { pengguna, verifikasiIdentitas } = useStore();
  const [id, setId] = useState("292403");
  const [email, setEmail] = useState("caesar.yusri@email.com");
  const [phone, setPhone] = useState("081234567890");
  const [touched, setTouched] = useState(false);
  const [berhasil, setBerhasil] = useState(false);
  const [gagal, setGagal] = useState(false);

  const validId = /^\d{6}$/.test(id.trim());
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const validPhone = /^08\d{8,12}$/.test(phone.trim());

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!validId || !validEmail || !validPhone) return;
    const cocok = verifikasiIdentitas({ idPengguna: id, email, noPonsel: phone });
    setBerhasil(cocok);
    setGagal(!cocok);
  }

  return (
    <>
      <PageHeader kode="UC-01 / Kepatuhan Identitas" badge="RegTech OJK POJK 10/2022"
        title="Verifikasi Identitas Pengguna"
        description="Lengkapi validasi identitas dasar Anda untuk membuka akses penuh ke sistem rekomendasi pinjaman online legal berizin OJK.">
        <Card className="p-4 flex items-center gap-3 w-full lg:w-auto">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${berhasil || pengguna.statusVerifikasi === "Terverifikasi" ? "bg-tertiary-fixed" : "bg-error-container"}`}>
            <span className={`material-symbols-outlined text-[22px] ${berhasil || pengguna.statusVerifikasi === "Terverifikasi" ? "text-on-tertiary-fixed" : "text-error"}`}>
              {berhasil || pengguna.statusVerifikasi === "Terverifikasi" ? "verified_user" : "gpp_maybe"}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">Status Verifikasi</span>
            <div className="mt-0.5"><StatusPill status={pengguna.statusVerifikasi} small /></div>
          </div>
        </Card>
      </PageHeader>

      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-12 lg:col-span-7">
          <Card className="p-5 sm:p-6 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-secondary/5 pointer-events-none" />
            <SectionTitle label="Formulir Validasi" title="Data Identitas Utama" icon="badge" />
            <form className="flex flex-col gap-4 relative z-10" onSubmit={submit} noValidate>
              <Field label="ID Pengguna" hint="6 Digit Numerik" icon="fingerprint" error={touched && !validId ? "ID Pengguna harus terdiri dari tepat 6 digit angka." : undefined}>
                <input className={`${inputClass} pl-11 tabular-nums tracking-wider`} inputMode="numeric" maxLength={6} placeholder="Contoh: 292403" value={id} onChange={(e) => setId(e.target.value.replace(/\D/g, "").slice(0, 6))} />
              </Field>
              <Field label="Email Aktif" hint="Untuk Notifikasi & Laporan" icon="mail" error={touched && !validEmail ? "Masukkan alamat email aktif yang valid." : undefined}>
                <input className={`${inputClass} pl-11`} type="email" placeholder="Contoh: caesar.yusri@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Nomor Ponsel Aktif" hint="Terhubung WhatsApp / SMS" icon="smartphone" error={touched && !validPhone ? "Nomor ponsel harus diawali 08 dan terdiri dari 10–14 digit." : undefined}>
                <input className={`${inputClass} pl-11 tabular-nums`} inputMode="numeric" maxLength={14} placeholder="Contoh: 081234567890" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 14))} />
              </Field>

              {gagal && (
                <div className="flex items-start gap-2 rounded-xl bg-error-container p-3 text-on-error-container">
                  <span className="material-symbols-outlined text-[20px]">error</span>
                  <div><p className="text-sm font-semibold">Verifikasi Gagal</p><p className="text-xs mt-0.5">Data tidak cocok dengan akun terdaftar. Periksa kembali ID, email, dan nomor ponsel Anda.</p></div>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button type="submit" className="bg-secondary hover:bg-on-secondary-fixed-variant text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  Verifikasi Identitas
                </button>
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-secondary">lock</span>
                  <span className="text-[11px]">Enkripsi AES-256 End-to-End</span>
                </div>
              </div>
            </form>

            {berhasil && (
              <div className="mt-5 bg-tertiary-fixed rounded-xl p-4 flex items-start gap-3">
                <span className="material-symbols-outlined text-on-tertiary-fixed text-[22px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <div>
                  <p className="font-semibold text-sm text-on-tertiary-fixed">Identitas Berhasil Diverifikasi</p>
                  <p className="text-xs text-on-tertiary-fixed-variant mt-1">Akun Anda dengan ID <strong className="tabular-nums">{id}</strong> telah tervalidasi. Anda kini dapat melanjutkan ke tahap Profil &amp; Kebutuhan Pinjaman.</p>
                  <Link href="/profil" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-on-tertiary-fixed underline">Lanjut isi profil <span className="material-symbols-outlined text-[14px]">arrow_forward</span></Link>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
          <div className="bg-primary text-on-primary rounded-xl p-5 shadow-md relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary/20 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div><span className="text-[10px] font-semibold uppercase tracking-widest text-primary-fixed-dim">Panduan Singkat</span><h3 className="font-display font-semibold text-lg mt-1">Alur Verifikasi 3 Langkah</h3></div>
                <span className="text-[10px] bg-primary-container text-primary-fixed px-2 py-1 rounded">Wajib</span>
              </div>
              <div className="flex flex-col gap-2.5 mt-4">
                {[
                  { n: 1, t: "Validasi Identitas Dasar", d: "Masukkan ID Pengguna (6 digit), email aktif, dan nomor ponsel untuk pencocokan sistem." },
                  { n: 2, t: "Profil & Kebutuhan Pinjaman", d: "Tentukan nominal dana, tenor cicilan, serta kemampuan bayar bulanan Anda." },
                  { n: 3, t: "Rekomendasi Pinjol Legal OJK", d: "Dapatkan daftar penyelenggara berizin resmi OJK dengan bunga transparan." },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3 bg-primary-container/70 p-3 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-xs font-bold shrink-0">{s.n}</div>
                    <div><p className="text-[13px] font-semibold">{s.t}</p><p className="text-[11px] text-primary-fixed-dim mt-0.5 leading-snug">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Card className="p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-on-tertiary-fixed text-[22px]">shield_lock</span></div>
              <div><h3 className="font-display font-semibold text-sm text-primary">Keamanan Data Pribadi</h3><span className="text-[10px] text-on-tertiary-container">Kepatuhan UU PDP &amp; Standar OJK</span></div>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">Data Anda hanya digunakan untuk proses verifikasi internal dan pencocokan kelayakan rekomendasi pinjaman legal. PinjolLegal <strong>tidak pernah</strong> mengakses daftar kontak, galeri foto, atau membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan.</p>
            <div className="grid grid-cols-2 gap-2">
              {[{ i: "enhanced_encryption", t: "Enkripsi SSL/TLS" }, { i: "policy", t: "Audit Berkala OJK" }].map((x) => (
                <div key={x.t} className="bg-surface-container-low rounded-lg p-2 flex items-center gap-1.5"><span className="material-symbols-outlined text-secondary text-[16px]">{x.i}</span><span className="text-[10px]">{x.t}</span></div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
