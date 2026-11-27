"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const navItems = [
  { href: "/", label: "Beranda", icon: "space_dashboard" },
  { href: "/verifikasi", label: "Verifikasi Identitas", icon: "fingerprint" },
  { href: "/profil", label: "Profil & Kebutuhan", icon: "person_outline" },
  { href: "/legalitas", label: "Cek Legalitas", icon: "gpp_maybe" },
  { href: "/rekomendasi", label: "Rekomendasi", icon: "recommend" },
  { href: "/edukasi", label: "Edukasi", icon: "school" },
  { href: "/laporan", label: "Laporan", icon: "description" },
];

export const adminItems = [
  { href: "/admin/penyelenggara", label: "Penyelenggara", icon: "account_balance" },
  { href: "/admin/produk", label: "Produk Pinjaman", icon: "payments" },
  { href: "/admin/kriteria", label: "Kriteria & Bobot", icon: "tune" },
  { href: "/admin/izin-dicabut", label: "Izin Dicabut", icon: "block" },
];

function NavLink({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
        active
          ? "bg-secondary text-white shadow-sm"
          : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
      }`}
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
      <span className="text-[13px] font-medium leading-tight">{label}</span>
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      {/* Top app bar */}
      <header className="sticky top-0 z-30 h-16 bg-surface-container-lowest/95 backdrop-blur border-b border-outline-variant/50 flex items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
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
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-[14px] text-secondary">
              verified_user
            </span>
            Data tervalidasi OJK
          </span>
          <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-primary text-[12px] font-bold">
            CY
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:flex w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16 flex-col gap-6 p-4 bg-surface-container-lowest border-r border-outline-variant/50 overflow-y-auto">
          <div>
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Menu Pengguna
            </p>
            <nav className="flex flex-col gap-0.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  {...item}
                  active={
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href)
                  }
                />
              ))}
            </nav>
          </div>
          <div>
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Kelola Data (Admin)
            </p>
            <nav className="flex flex-col gap-0.5">
              {adminItems.map((item) => (
                <NavLink
                  key={item.href}
                  {...item}
                  active={pathname.startsWith(item.href)}
                />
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

        {/* Main content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t border-outline-variant/50 flex items-center justify-around px-1 py-1.5">
        {navItems.slice(0, 5).map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg min-w-[60px] ${
                active ? "text-secondary" : "text-on-surface-variant"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {item.icon}
              </span>
              <span className="text-[9px] font-medium leading-tight text-center">
                {item.label.split(" ")[0]}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
