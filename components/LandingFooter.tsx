import Link from "next/link";

export function LandingFooter({ sudahMasuk }: { sudahMasuk: boolean }) {
  const tautanAkun = sudahMasuk
    ? [
        { href: "/beranda", label: "Dashboard" },
        { href: "/legalitas", label: "Cek legalitas" },
        { href: "/rekomendasi", label: "Lihat rekomendasi" },
        { href: "/edukasi", label: "Materi edukasi" },
      ]
    : [
        { href: "/login", label: "Masuk" },
        { href: "/register", label: "Daftar akun" },
        { href: "/login", label: "Cek legalitas" },
        { href: "/login", label: "Lihat rekomendasi" },
      ];

  return (
    <footer className="border-t border-outline-variant/50 bg-surface-container-lowest">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="material-symbols-outlined text-[20px] text-on-primary">
                  account_balance_wallet
                </span>
              </div>
              <div className="leading-tight">
                <span className="block font-display text-[15px] font-bold text-primary">
                  PinjolLegal
                </span>
                <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
                  Sistem Rekomendasi Pinjaman Online Legal
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-6 text-on-surface-variant">
              Membantu masyarakat memeriksa legalitas aplikasi pinjaman online dan
              menemukan produk berizin OJK sesuai profil risiko serta kemampuan bayar.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-tertiary-fixed px-3 py-1.5 text-[11px] font-medium text-on-tertiary-fixed">
              <span className="material-symbols-outlined text-[14px]">
                verified_user
              </span>
              Mengacu pada data izin OJK
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Jelajahi
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-xs text-on-surface-variant">
              {[
                { href: "#fitur", label: "Fitur" },
                { href: "#cara-kerja", label: "Cara Kerja" },
                { href: "#edukasi", label: "Edukasi" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Akun
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-xs text-on-surface-variant">
              {tautanAkun.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-outline-variant/50 pt-6 text-[11px] leading-5 text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PinjolLegal. Seluruh hak cipta dilindungi.</p>
          <p className="max-w-xl sm:text-right">
            PinjolLegal bukan penyelenggara pinjaman. Selalu periksa status izin
            penyelenggara melalui kanal resmi OJK sebelum bertransaksi.
          </p>
        </div>
      </div>
    </footer>
  );
}
