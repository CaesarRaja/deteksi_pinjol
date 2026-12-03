"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const tautan = [
  { href: "#fitur", label: "Fitur" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#edukasi", label: "Edukasi" },
  { href: "#faq", label: "FAQ" },
];

export function LandingHeader({ sudahMasuk }: { sudahMasuk: boolean }) {
  const [terbuka, setTerbuka] = useState(false);
  const [mengecil, setMengecil] = useState(false);
  const islandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const perbarui = () => setMengecil(window.scrollY > 24);
    perbarui();
    window.addEventListener("scroll", perbarui, { passive: true });
    return () => window.removeEventListener("scroll", perbarui);
  }, []);

  useEffect(() => {
    if (!terbuka) return;

    const saatKlikLuar = (event: PointerEvent) => {
      if (islandRef.current && !islandRef.current.contains(event.target as Node)) {
        setTerbuka(false);
      }
    };
    const saatEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTerbuka(false);
    };

    document.addEventListener("pointerdown", saatKlikLuar);
    document.addEventListener("keydown", saatEscape);
    return () => {
      document.removeEventListener("pointerdown", saatKlikLuar);
      document.removeEventListener("keydown", saatEscape);
    };
  }, [terbuka]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4">
      <div
        ref={islandRef}
        className={`pointer-events-auto w-full max-w-4xl overflow-hidden border border-outline-variant/60 bg-surface-container-lowest/80 backdrop-blur-xl transition-all duration-300 ease-out motion-reduce:transition-none ${
          terbuka ? "rounded-3xl" : "rounded-full"
        } ${mengecil ? "shadow-md shadow-primary/10" : "shadow-lg shadow-primary/5"}`}
      >
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 ease-out motion-reduce:transition-none ${
            mengecil ? "h-14 px-3 sm:px-4" : "h-16 px-4 sm:px-5"
          }`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setTerbuka(false)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <span className="material-symbols-outlined text-[19px] text-on-primary">
                account_balance_wallet
              </span>
            </div>
            <span className="font-display text-[15px] font-bold text-primary">
              PinjolLegal
            </span>
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
            aria-label="Navigasi utama"
          >
            {tautan.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
            {sudahMasuk ? (
              <Link
                href="/beranda"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[13px] font-semibold text-on-secondary shadow-sm transition-colors hover:bg-on-secondary-fixed-variant"
              >
                <span className="material-symbols-outlined text-[17px]">
                  space_dashboard
                </span>
                Buka Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full px-4 py-2 text-[13px] font-semibold text-primary transition-colors hover:bg-surface-container-low"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-secondary px-4 py-2 text-[13px] font-semibold text-on-secondary shadow-sm transition-colors hover:bg-on-secondary-fixed-variant"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setTerbuka((nilai) => !nilai)}
            aria-expanded={terbuka}
            aria-controls="menu-landing"
            aria-label={terbuka ? "Tutup menu" : "Buka menu"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-primary transition-colors hover:bg-surface-container lg:hidden"
          >
            <span className="material-symbols-outlined text-[21px]">
              {terbuka ? "close" : "menu"}
            </span>
          </button>
        </div>

        <div
          id="menu-landing"
          aria-hidden={!terbuka}
          className={`grid transition-all duration-300 ease-out motion-reduce:transition-none lg:hidden ${
            terbuka
              ? "visible grid-rows-[1fr] opacity-100"
              : "invisible grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-outline-variant/50 px-4 pb-4 pt-3">
              <nav className="flex flex-col" aria-label="Navigasi mobile">
                {tautan.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setTerbuka(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-3 grid gap-2">
                {sudahMasuk ? (
                  <Link
                    href="/beranda"
                    onClick={() => setTerbuka(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-on-secondary"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      space_dashboard
                    </span>
                    Buka Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setTerbuka(false)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low px-4 py-3 text-sm font-semibold text-primary"
                    >
                      Masuk
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setTerbuka(false)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-on-secondary"
                    >
                      Daftar Gratis
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
