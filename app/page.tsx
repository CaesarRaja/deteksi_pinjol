"use client";

import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHeader, Card, SectionTitle, StatusPill } from "@/components/ui";
import { formatRupiah } from "@/lib/data";

export default function BerandaPage() {
  const { pengguna, profil, verifikasi, rekomendasi, penyelenggara } = useStore();
  const legalCount = penyelenggara.filter((p) => p.statusLegal === "Legal").length;
  const sisa = profil ? profil.penghasilan - profil.pengeluaran : 0;
  const rasio = profil && profil.penghasilan > 0 ? Math.round((profil.jumlahPinjaman / profil.penghasilan) * 100) : 0;

  return (
    <>
      <PageHeader kode="Beranda / Profil Risiko" badge="RegTech OJK POJK 10/2022"
        title="Selamat datang di PinjolLegal"
        description="Periksa legalitas pinjol, kenali profil risiko Anda, dan dapatkan rekomendasi pinjaman online legal berizin OJK yang paling sesuai dengan kemampuan bayar.">
        <StatusPill status={pengguna.statusVerifikasi} />
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { icon: "account_balance", label: "Penyelenggara Legal", value: `${legalCount} Lembaga`, color: "bg-tertiary-fixed text-on-tertiary-fixed" },
          { icon: "verified_user", label: "Status Identitas", value: pengguna.statusVerifikasi, color: "bg-secondary-fixed text-on-secondary-fixed" },
          { icon: "fact_check", label: "Verifikasi Dilakukan", value: `${verifikasi.length} kali`, color: "bg-primary-fixed text-on-primary-fixed" },
          { icon: "recommend", label: "Rekomendasi Diterima", value: `${rekomendasi.length} kali`, color: "bg-secondary-container text-on-secondary-container" },
        ].map((s) => (
          <Card key={s.label} className="p-4 flex flex-col gap-2">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.color}`}><span className="material-symbols-outlined text-[18px]">{s.icon}</span></div>
            <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">{s.label}</span>
            <span className="font-display font-semibold text-base text-primary leading-tight">{s.value}</span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4 items-start">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
          <Card className="p-5">
            <SectionTitle label="Kapasitas Finansial Mandiri" title="Kemampuan Bayar Anda" icon="monitoring"
              right={<span className="inline-flex items-center gap-1 text-[11px] text-on-tertiary-container bg-tertiary-fixed rounded-full px-2 py-1"><span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container" />Rasio Aman</span>} />
            {profil ? (
              <>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Rasio Cicilan", value: `${rasio}%`, sub: "dari penghasilan" },
                    { label: "Sisa Bersih", value: formatRupiah(sisa), sub: "cashflow aman" },
                    { label: "Penghasilan", value: formatRupiah(profil.penghasilan), sub: "per bulan" },
                  ].map((x) => (
                    <div key={x.label} className="bg-surface-container-low rounded-lg p-3">
                      <p className="text-[10px] text-on-surface-variant">{x.label}</p>
                      <p className="font-display font-semibold text-base text-secondary tabular-nums mt-0.5">{x.value}</p>
                      <p className="text-[10px] text-on-surface-variant">{x.sub}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] text-on-surface-variant mb-1.5"><span>Rasio penggunaan penghasilan</span><span className="tabular-nums">{rasio}% / 30%</span></div>
                  <div className="h-2 rounded-full bg-surface-container-high overflow-hidden"><div className={`h-full rounded-full ${rasio <= 30 ? "bg-secondary" : "bg-error"}`} style={{ width: `${Math.min(rasio, 100)}%` }} /></div>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-[32px] text-outline">monitoring</span>
                <p className="text-sm text-on-surface-variant mt-2">Belum ada profil keuangan. Isi profil Anda untuk melihat kapasitas bayar dan mendapatkan rekomendasi.</p>
                <Link href="/profil" className="mt-3 inline-flex items-center gap-2 bg-secondary text-on-secondary text-sm font-medium px-4 py-2 rounded-xl">Isi Profil Sekarang<span className="material-symbols-outlined text-[16px]">arrow_forward</span></Link>
              </div>
            )}
          </Card>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { href: "/legalitas", icon: "gpp_maybe", title: "Cek Legalitas", desc: "Verifikasi izin OJK aplikasi pinjol" },
              { href: "/rekomendasi", icon: "recommend", title: "Rekomendasi", desc: "Lihat pinjaman legal terbaik" },
              { href: "/edukasi", icon: "school", title: "Edukasi", desc: "Kenali risiko pinjol ilegal" },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow group">
                <span className="material-symbols-outlined text-secondary text-[22px]">{a.icon}</span>
                <p className="font-display font-semibold text-sm text-primary mt-2 group-hover:text-secondary">{a.title}</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">{a.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <div className="bg-primary text-on-primary rounded-xl p-5 shadow-md relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary/20 pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-fixed-dim">Panduan Singkat</span>
              <h3 className="font-display font-semibold text-lg mt-1">Alur 3 Langkah Menuju Pinjaman Aman</h3>
              <div className="flex flex-col gap-2.5 mt-4">
                {[
                  { n: 1, t: "Verifikasi Identitas", d: "Cocokkan ID, email, dan nomor ponsel Anda.", done: pengguna.statusVerifikasi === "Terverifikasi" },
                  { n: 2, t: "Profil & Kebutuhan", d: "Tentukan penghasilan, pengeluaran, tenor, dan profil risiko.", done: !!profil },
                  { n: 3, t: "Rekomendasi Legal OJK", d: "Dapatkan urutan produk pinjaman legal sesuai profil Anda.", done: rekomendasi.length > 0 },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3 bg-primary-container/70 p-3 rounded-lg">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${s.done ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-surface-container-high text-primary"}`}>{s.done ? "✓" : s.n}</div>
                    <div><p className="text-[13px] font-semibold">{s.t}</p><p className="text-[11px] text-primary-fixed-dim mt-0.5 leading-snug">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Card className="p-5 flex gap-3">
            <div className="w-11 h-11 rounded-xl bg-tertiary-fixed flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-on-tertiary-fixed text-[22px]">shield_lock</span></div>
            <div><h3 className="font-display font-semibold text-sm text-primary">Penyaringan Legalitas Otomatis</h3><p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">Sistem hanya merekomendasikan produk dari penyelenggara berizin dan diawasi OJK. Data pribadi Anda tidak pernah dibagikan tanpa persetujuan.</p></div>
          </Card>
        </div>
      </div>
    </>
  );
}
