import Link from "next/link";
import { requireUser } from "@/lib/auth";
import {
  ambilAuditLog,
  ambilKriteria,
  ambilPenyelenggara,
  ambilProduk,
  ambilProfil,
  ambilRiwayatRekomendasi,
  ambilRiwayatVerifikasi,
  ambilStatistikDashboard,
  ambilStatistikPenyelenggara,
} from "@/lib/repositori";
import { hitungCicilanBulanan, hitungRekomendasi } from "@/lib/logic";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { Card, PageHeader, SectionTitle, StatusPill } from "@/components/ui";
import type { Pengguna } from "@/lib/types";

export const instant = false;

export default async function BerandaPage() {
  const pengguna = await requireUser();

  if (pengguna.peran === "Penyelenggara") {
    return <DashboardPenyelenggara pengguna={pengguna} />;
  }
  if (pengguna.peran === "OJK") {
    return <DashboardOJK pengguna={pengguna} />;
  }
  return <DashboardPengguna pengguna={pengguna} />;
}

function KartuStatistik({
  icon,
  label,
  value,
  color,
}: {
  icon: string;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <Card className="p-4 flex flex-col gap-2">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      </div>
      <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
        {label}
      </span>
      <span className="font-display font-semibold text-base text-primary leading-tight">
        {value}
      </span>
    </Card>
  );
}

async function DashboardPengguna({ pengguna }: { pengguna: Pengguna }) {
  const [profil, verifikasi, rekomendasi, statistik] = await Promise.all([
    ambilProfil(pengguna.idPengguna),
    ambilRiwayatVerifikasi(pengguna.idPengguna, { limit: 6 }),
    ambilRiwayatRekomendasi(pengguna.idPengguna, { limit: 6 }),
    ambilStatistikDashboard(),
  ]);

  const sisa = profil ? profil.penghasilan - profil.pengeluaran : 0;

  // Gunakan cicilan produk unggulan agar rasio konsisten dengan rekomendasi.
  let acuan: { bunga: number; biaya: number } | undefined;
  if (profil) {
    const [produk, penyelenggara, kriteria] = await Promise.all([
      ambilProduk(),
      ambilPenyelenggara(),
      ambilKriteria(),
    ]);
    acuan = hitungRekomendasi(profil, produk, penyelenggara, kriteria).items[0];
  }
  const cicilan = profil
    ? acuan
      ? hitungCicilanBulanan(acuan, profil.jumlahPinjaman, profil.tenor)
      : Math.round(profil.jumlahPinjaman / Math.max(profil.tenor, 1))
    : 0;
  const rasio =
    profil && profil.penghasilan > 0
      ? Math.round((cicilan / profil.penghasilan) * 100)
      : 0;
  const terverifikasi = pengguna.statusVerifikasi === "Terverifikasi";

  return (
    <>
      <PageHeader
        kode="Beranda / Pengguna"
        badge="RegTech OJK POJK 10/2022"
        title={`Selamat datang, ${pengguna.nama.split(" ")[0]}`}
        description="Periksa legalitas pinjol, kelola profil risiko, dan dapatkan rekomendasi pinjaman online legal yang sesuai kemampuan bayar."
      >
        <StatusPill status={pengguna.statusVerifikasi} />
      </PageHeader>

      {!terverifikasi && (
        <div className="mb-5 flex items-start gap-3 rounded-xl bg-secondary-fixed p-4 text-on-secondary-fixed">
          <span className="material-symbols-outlined text-[20px]">fingerprint</span>
          <div className="flex-1">
            <p className="text-sm font-semibold">Verifikasi identitas dulu</p>
            <p className="text-xs mt-0.5">
              Fitur profil, cek legalitas, dan rekomendasi terbuka setelah identitas
              Anda terverifikasi (UC-01).
            </p>
          </div>
          <Link
            href="/verifikasi"
            className="text-xs font-semibold underline whitespace-nowrap"
          >
            Verifikasi
          </Link>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <KartuStatistik
          icon="account_balance"
          label="Penyelenggara Legal"
          value={`${statistik.penyelenggaraLegal} Lembaga`}
          color="bg-tertiary-fixed text-on-tertiary-fixed"
        />
        <KartuStatistik
          icon="verified_user"
          label="Status Identitas"
          value={pengguna.statusVerifikasi}
          color="bg-secondary-fixed text-on-secondary-fixed"
        />
        <KartuStatistik
          icon="fact_check"
          label="Verifikasi Dilakukan"
          value={`${verifikasi.length} kali`}
          color="bg-primary-fixed text-on-primary-fixed"
        />
        <KartuStatistik
          icon="recommend"
          label="Rekomendasi Diterima"
          value={`${rekomendasi.length} kali`}
          color="bg-secondary-container text-on-secondary-container"
        />
      </div>

      <div className="grid grid-cols-12 gap-4 items-start">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
          <Card className="p-5">
            <SectionTitle
              label="Kapasitas Finansial Mandiri"
              title="Kemampuan Bayar Anda"
              icon="monitoring"
              right={
                <span className="inline-flex items-center gap-1 text-[11px] text-on-tertiary-container bg-tertiary-fixed rounded-full px-2 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container" />
                  {rasio <= 30 ? "Rasio Aman" : "Perlu Dikurangi"}
                </span>
              }
            />
            {profil ? (
              <>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      label: "Rasio Cicilan",
                      value: `${rasio}%`,
                      sub: `${formatRupiah(cicilan)}/bln`,
                    },
                    { label: "Sisa Bersih", value: formatRupiah(sisa), sub: "cashflow" },
                    { label: "Penghasilan", value: formatRupiah(profil.penghasilan), sub: "per bulan" },
                  ].map((x) => (
                    <div key={x.label} className="bg-surface-container-low rounded-lg p-3">
                      <p className="text-[10px] text-on-surface-variant">{x.label}</p>
                      <p className="font-display font-semibold text-base text-secondary tabular-nums mt-0.5">
                        {x.value}
                      </p>
                      <p className="text-[10px] text-on-surface-variant">{x.sub}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] text-on-surface-variant mb-1.5">
                    <span>Rasio cicilan terhadap penghasilan</span>
                    <span className="tabular-nums">{rasio}% / 30%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className={`h-full rounded-full ${rasio <= 30 ? "bg-secondary" : "bg-error"}`}
                      style={{ width: `${Math.min(rasio, 100)}%` }}
                    />
                  </div>
                </div>
                <Link
                  href="/profil"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-secondary"
                >
                  Ubah profil & kebutuhan
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </>
            ) : (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-[32px] text-outline">
                  monitoring
                </span>
                <p className="text-sm text-on-surface-variant mt-2">
                  Belum ada profil keuangan. Isi profil Anda untuk melihat kapasitas
                  bayar dan mendapatkan rekomendasi.
                </p>
                <Link
                  href="/profil"
                  className="mt-3 inline-flex items-center gap-2 bg-secondary text-on-secondary text-sm font-medium px-4 py-2 rounded-xl"
                >
                  Isi Profil Sekarang
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            )}
          </Card>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { href: "/legalitas", icon: "gpp_maybe", title: "Cek Legalitas", desc: "Verifikasi izin OJK aplikasi pinjol" },
              { href: "/rekomendasi", icon: "recommend", title: "Rekomendasi", desc: "Lihat pinjaman legal terbaik" },
              { href: "/edukasi", icon: "school", title: "Edukasi", desc: "Kenali risiko pinjol ilegal" },
            ].map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow group"
              >
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  {a.icon}
                </span>
                <p className="font-display font-semibold text-sm text-primary mt-2 group-hover:text-secondary">
                  {a.title}
                </p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">{a.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <div className="bg-primary text-on-primary rounded-xl p-5 shadow-md relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary/20 pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-fixed-dim">
                Panduan Singkat
              </span>
              <h3 className="font-display font-semibold text-lg mt-1">
                Alur 3 Langkah Menuju Pinjaman Aman
              </h3>
              <div className="flex flex-col gap-2.5 mt-4">
                {[
                  { n: 1, t: "Verifikasi Identitas", d: "Cocokkan email dan nomor ponsel Anda.", done: terverifikasi },
                  { n: 2, t: "Profil & Kebutuhan", d: "Tentukan penghasilan, pengeluaran, tenor, dan profil risiko.", done: !!profil },
                  { n: 3, t: "Rekomendasi Legal OJK", d: "Dapatkan urutan produk pinjaman legal sesuai profil.", done: rekomendasi.length > 0 },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3 bg-primary-container/70 p-3 rounded-lg">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${
                        s.done
                          ? "bg-tertiary-fixed text-on-tertiary-fixed"
                          : "bg-surface-container-high text-primary"
                      }`}
                    >
                      {s.done ? "✓" : s.n}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold">{s.t}</p>
                      <p className="text-[11px] text-primary-fixed-dim mt-0.5 leading-snug">
                        {s.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="p-5">
            <SectionTitle label="Riwayat" title="Aktivitas Terakhir" icon="history" />
            {verifikasi.length === 0 && rekomendasi.length === 0 ? (
              <p className="text-xs text-on-surface-variant py-1">
                Belum ada aktivitas. Mulai dari cek legalitas atau minta rekomendasi.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {verifikasi.slice(0, 3).map((v) => (
                  <div
                    key={`v-${v.idRiwayat}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-primary truncate">
                        {v.namaAplikasi}
                      </p>
                      <p className="text-[10px] text-on-surface-variant">
                        Verifikasi • {formatTanggal(v.tanggal)}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-semibold shrink-0 ${
                        v.statusLegal === "Legal"
                          ? "text-on-tertiary-container"
                          : v.statusLegal === "Menunggu Verifikasi"
                            ? "text-secondary"
                            : "text-error"
                      }`}
                    >
                      {v.statusLegal}
                    </span>
                  </div>
                ))}
                {rekomendasi.slice(0, 3).map((r) => (
                  <div
                    key={`r-${r.idRiwayat}`}
                    className="rounded-lg bg-surface-container-low px-3 py-2"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-primary">
                        Rekomendasi {formatTanggal(r.tanggal)}
                      </p>
                      <span className="text-[10px] text-on-surface-variant">
                        {r.items.length} produk
                      </span>
                    </div>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">
                      {r.profilRisiko} • {formatRupiah(r.jumlahPinjaman)} • {r.tenor} bln
                    </p>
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

async function DashboardPenyelenggara({ pengguna }: { pengguna: Pengguna }) {
  const [statistik, penyelenggara, produk] = await Promise.all([
    ambilStatistikPenyelenggara(pengguna.idPengguna),
    ambilPenyelenggara({ idPemilik: pengguna.idPengguna }),
    ambilProduk({ idPemilik: pengguna.idPengguna }),
  ]);

  return (
    <>
      <PageHeader
        kode="Beranda / Penyelenggara"
        badge="Portal Regulasi OJK"
        title={`Halo, ${pengguna.nama}`}
        description="Kelola data penyelenggara dan produk pinjaman milik Anda. Perubahan langsung memengaruhi hasil verifikasi dan rekomendasi pengguna."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">verified_user</span>
          Akun Penyelenggara
        </span>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <KartuStatistik
          icon="account_balance"
          label="Penyelenggara Saya"
          value={statistik.totalPenyelenggara}
          color="bg-primary-fixed text-on-primary-fixed"
        />
        <KartuStatistik
          icon="verified_user"
          label="Berizin Legal"
          value={statistik.totalLegal}
          color="bg-tertiary-fixed text-on-tertiary-fixed"
        />
        <KartuStatistik
          icon="payments"
          label="Produk Terdaftar"
          value={statistik.totalProduk}
          color="bg-secondary-fixed text-on-secondary-fixed"
        />
      </div>

      <div className="grid grid-cols-12 gap-4 items-start">
        <div className="col-span-12 lg:col-span-7">
          <Card className="p-5">
            <SectionTitle
              label="Data Milik Anda"
              title="Penyelenggara"
              icon="account_balance"
              right={
                <Link
                  href="/admin/penyelenggara"
                  className="text-[11px] font-semibold text-secondary"
                >
                  Kelola
                </Link>
              }
            />
            {penyelenggara.length === 0 ? (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-[30px] text-outline">
                  add_business
                </span>
                <p className="text-sm text-on-surface-variant mt-2">
                  Belum ada penyelenggara terdaftar untuk akun Anda.
                </p>
                <Link
                  href="/admin/penyelenggara"
                  className="mt-3 inline-flex items-center gap-2 bg-secondary text-on-secondary text-sm font-medium px-4 py-2 rounded-xl"
                >
                  Daftarkan Penyelenggara
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {penyelenggara.map((p) => (
                  <div
                    key={p.idPenyelenggara}
                    className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low px-3 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-primary">{p.nama}</p>
                      <p className="text-[10px] text-on-surface-variant">
                        {p.namaAplikasi} • {p.nomorIzin}
                      </p>
                    </div>
                    <StatusPill status={p.statusLegal} small />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <Card className="p-5">
            <SectionTitle
              label="Katalog"
              title="Produk Pinjaman"
              icon="payments"
              right={
                <Link
                  href="/admin/produk"
                  className="text-[11px] font-semibold text-secondary"
                >
                  Kelola
                </Link>
              }
            />
            {produk.length === 0 ? (
              <p className="text-xs text-on-surface-variant py-2">
                Belum ada produk. Tambahkan produk agar dapat muncul di rekomendasi
                pengguna.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {produk.slice(0, 6).map((p) => (
                  <div
                    key={p.idProduk}
                    className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-medium text-primary">{p.namaProduk}</p>
                      <p className="text-[10px] text-on-surface-variant">
                        Bunga {p.bunga}% • Plafon {formatRupiah(p.plafon)}
                      </p>
                    </div>
                    <span className="text-[10px] text-on-surface-variant">
                      {p.tenorMaks} bln
                    </span>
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

async function DashboardOJK({ pengguna }: { pengguna: Pengguna }) {
  const [statistik, audit, penyelenggara, produk] = await Promise.all([
    ambilStatistikDashboard(),
    ambilAuditLog(8),
    ambilPenyelenggara(),
    ambilProduk(),
  ]);

  return (
    <>
      <PageHeader
        kode="Beranda / OJK"
        badge="Pengawasan & Regulasi"
        title={`Selamat datang, ${pengguna.nama}`}
        description="Pantau seluruh penyelenggara, produk, kriteria penilaian, dan jejak audit sistem."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">admin_panel_settings</span>
          Akun OJK / Admin
        </span>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
        <KartuStatistik
          icon="account_balance"
          label="Penyelenggara Legal"
          value={statistik.penyelenggaraLegal}
          color="bg-tertiary-fixed text-on-tertiary-fixed"
        />
        <KartuStatistik
          icon="block"
          label="Izin Dicabut"
          value={statistik.penyelenggaraIlegal}
          color="bg-error-container text-on-error-container"
        />
        <KartuStatistik
          icon="payments"
          label="Produk"
          value={statistik.totalProduk}
          color="bg-primary-fixed text-on-primary-fixed"
        />
        <KartuStatistik
          icon="tune"
          label="Kriteria"
          value={statistik.totalKriteria}
          color="bg-secondary-fixed text-on-secondary-fixed"
        />
        <KartuStatistik
          icon="fact_check"
          label="Verifikasi"
          value={statistik.totalVerifikasi}
          color="bg-secondary-container text-on-secondary-container"
        />
        <KartuStatistik
          icon="recommend"
          label="Rekomendasi"
          value={statistik.totalRekomendasi}
          color="bg-surface-container-high text-primary"
        />
      </div>

      <div className="grid grid-cols-12 gap-4 items-start">
        <div className="col-span-12 lg:col-span-5">
          <Card className="p-5">
            <SectionTitle label="Akses Cepat" title="Menu Pengawasan" icon="dashboard" />
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: "/admin/penyelenggara", icon: "account_balance", label: "Penyelenggara" },
                { href: "/admin/produk", icon: "payments", label: "Produk" },
                { href: "/admin/kriteria", icon: "tune", label: "Kriteria & Bobot" },
                { href: "/admin/izin-dicabut", icon: "block", label: "Izin Dicabut" },
                { href: "/admin/audit", icon: "history", label: "Audit Log" },
                { href: "/edukasi", icon: "school", label: "Edukasi" },
              ].map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="flex items-center gap-2 rounded-lg bg-surface-container-low hover:bg-secondary-fixed px-3 py-2.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    {a.icon}
                  </span>
                  <span className="text-[11px] font-medium text-primary">{a.label}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-surface-container-low p-3">
              <p className="text-[11px] text-on-surface-variant">
                {penyelenggara.length} penyelenggara, {produk.length} produk, dan{" "}
                {statistik.totalKriteria} kriteria penilaian saat ini.
              </p>
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <Card className="overflow-hidden">
            <div className="p-4 border-b border-outline-variant/50 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-secondary">
                  Auditabilitas
                </span>
                <h3 className="font-display font-semibold text-primary">
                  Aktivitas Terbaru
                </h3>
              </div>
              <Link href="/admin/audit" className="text-[11px] font-semibold text-secondary">
                Lihat semua
              </Link>
            </div>
            {audit.length === 0 ? (
              <p className="p-4 text-xs text-on-surface-variant">Belum ada aktivitas.</p>
            ) : (
              <div className="divide-y divide-outline-variant/40">
                {audit.map((a) => (
                  <div key={a.idAudit} className="px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-primary truncate">
                        {a.aksi} • {a.entitas}
                        {a.idEntitas ? ` #${a.idEntitas}` : ""}
                      </p>
                      <p className="text-[10px] text-on-surface-variant">
                        {a.namaAktor ?? "Sistem"} • {a.tanggal}
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-[16px] text-outline">
                      chevron_right
                    </span>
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
