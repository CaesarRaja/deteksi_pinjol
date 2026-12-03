import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-16 flex items-center px-4 sm:px-8 border-b border-outline-variant/50 bg-surface-container-lowest">
        <Link href="/login" className="flex items-center gap-3">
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
      </header>
      <main className="flex-1 grid place-items-center p-4 sm:p-8">{children}</main>
      <footer className="py-4 text-center text-[11px] text-on-surface-variant">
        Data pribadi dilindungi sesuai UU PDP dan standar OJK.
      </footer>
    </div>
  );
}
