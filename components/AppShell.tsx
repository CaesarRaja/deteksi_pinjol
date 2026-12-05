"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { keluarAction } from "@/lib/actions/auth";
import type { Pengguna } from "@/lib/types";

type ItemNav = { href: string; label: string; icon: string };

const navPengguna: ItemNav[] = [
  { href: "/beranda", label: "Beranda", icon: "space_dashboard" },
  { href: "/verifikasi", label: "Verifikasi Identitas", icon: "fingerprint" },
  { href: "/profil", label: "Profil & Kebutuhan", icon: "person_outline" },
  { href: "/legalitas", label: "Cek Legalitas", icon: "gpp_maybe" },
  { href: "/rekomendasi", label: "Rekomendasi", icon: "recommend" },
  { href: "/edukasi", label: "Edukasi", icon: "school" },
  { href: "/laporan", label: "Laporan", icon: "description" },
];

const navPenyelenggara: ItemNav[] = [
  { href: "/beranda", label: "Beranda", icon: "space_dashboard" },
  { href: "/admin/penyelenggara", label: "Penyelenggara Saya", icon: "account_balance" },
  { href: "/admin/produk", label: "Produk Pinjaman", icon: "payments" },
  { href: "/edukasi", label: "Edukasi", icon: "school" },
];

const navOJK: ItemNav[] = [
  { href: "/beranda", label: "Beranda", icon: "space_dashboard" },
  { href: "/admin/penyelenggara", label: "Penyelenggara", icon: "account_balance" },
  { href: "/admin/produk", label: "Produk Pinjaman", icon: "payments" },
  { href: "/admin/kriteria", label: "Kriteria & Bobot", icon: "tune" },
  { href: "/admin/izin-dicabut", label: "Izin Dicabut", icon: "block" },
  { href: "/admin/audit", label: "Audit Log", icon: "history" },
  { href: "/edukasi", label: "Edukasi", icon: "school" },
];

function daftarNav(peran: Pengguna["peran"]): ItemNav[] {
  if (peran === "OJK") return navOJK;
  if (peran === "Penyelenggara") return navPenyelenggara;
  return navPengguna;
}

function inisial(nama: string): string {
  const bagian = nama.replace(/^PT\s+/i, "").trim().split(/\s+/);
  return (bagian[0]?.[0] ?? "?").toUpperCase() + (bagian[1]?.[0] ?? "").toUpperCase();
}

function NavLink({
  item,
  active,
}: {
  item: ItemNav;
  active: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
        active
          ? "bg-secondary text-white shadow-sm"
          : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
      }`}
    >
      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
      <span className="text-[13px] font-medium leading-tight">{item.label}</span>
    </Link>
  );
}

export function AppShell({
  pengguna,
  children,
}: {
  pengguna: Pengguna;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const nav = daftarNav(pengguna.peran);

  const aktif = (href: string) =>
    href === "/beranda" ? pathname === "/beranda" : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 h-16 bg-surface-container-lowest/95 backdrop-blur border-b border-outline-variant/50 flex items-center justify-between px-4 sm:px-6 print:hidden">
        <Link href="/beranda" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-[20px]">
              account_balance_wallet
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-primary text-[15px] block">
              PinjolLegal
            </span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">
              Sistem Rekomendasi Pinjaman Online Legal
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-[14px] text-secondary">
              verified_user
            </span>
            Data tervalidasi OJK
          </span>
          <div className="hidden md:block text-right leading-tight">
            <p className="text-[12px] font-semibold text-primary max-w-[160px] truncate">
              {pengguna.nama}
            </p>
            <p className="text-[10px] text-on-surface-variant">{pengguna.peran}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-primary text-[12px] font-bold">
            {inisial(pengguna.nama)}
          </div>
          <form action={keluarAction}>
            <button
              type="submit"
              title="Keluar"
              className="w-9 h-9 rounded-lg bg-surface-container-low hover:bg-error-container text-on-surface-variant hover:text-error flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
            </button>
          </form>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden lg:flex w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16 flex-col gap-6 p-4 bg-surface-container-lowest border-r border-outline-variant/50 overflow-y-auto print:hidden">
          <div>
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Menu {pengguna.peran}
            </p>
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <NavLink key={item.href} item={item} active={aktif(item.href)} />
              ))}
            </nav>
          </div>
          <div className="mt-auto rounded-lg bg-primary p-3 text-on-primary">
            <span className="material-symbols-outlined text-[20px] text-primary-fixed-dim">
              shield_lock
            </span>
            <p className="text-[11px] mt-1 leading-snug text-primary-fixed">
              Data pribadi Anda dilindungi sesuai UU PDP dan standar OJK.
            </p>
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 print:p-0">
          {children}
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t border-outline-variant/50 flex items-center justify-around px-1 py-1.5 print:hidden">
        {nav.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg min-w-[60px] ${
              aktif(item.href) ? "text-secondary" : "text-on-surface-variant"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {item.icon}
            </span>
            <span className="text-[9px] font-medium leading-tight text-center">
              {item.label.split(" ")[0]}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
