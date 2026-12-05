"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { AuthVisual } from "@/components/AuthVisual";
import { PasswordField } from "@/components/PasswordField";
import { Field, inputClass } from "@/components/ui";
import { daftarAction } from "@/lib/actions/auth";

export default function RegisterPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [noPonsel, setNoPonsel] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [peran, setPeran] = useState<"Pengguna" | "Penyelenggara">("Pengguna");
  const [galat, setGalat] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setGalat("");
    startTransition(async () => {
      const hasil = await daftarAction({ nama, email, noPonsel, kataSandi, peran });
      if (!hasil.ok) setGalat(hasil.pesan);
    });
  }

  return (
    <div className="w-full max-w-5xl grid overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm lg:grid-cols-2">
      <div className="p-6 sm:p-10">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
          Registrasi
        </span>
        <h1 className="font-display font-bold text-2xl text-primary mt-1">
          Buat akun baru
        </h1>
        <p className="text-sm text-on-surface-variant mt-1 mb-5">
          Pilih peran Anda. Akun OJK hanya dibuat oleh administrator sistem.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {([
            { v: "Pengguna", t: "Pengguna", d: "Cari pinjaman legal", i: "person" },
            {
              v: "Penyelenggara",
              t: "Penyelenggara",
              d: "Kelola data & produk",
              i: "account_balance",
            },
          ] as const).map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => setPeran(o.v)}
              className={`rounded-xl border p-3 text-left transition-all ${
                peran === o.v
                  ? "border-secondary bg-secondary-fixed ring-1 ring-secondary"
                  : "border-outline-variant bg-surface-container-lowest hover:border-secondary"
              }`}
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">
                {o.i}
              </span>
              <p className="text-[12px] font-semibold text-primary mt-1">{o.t}</p>
              <p className="text-[10px] text-on-surface-variant">{o.d}</p>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <Field label="Nama Lengkap / Nama Badan" icon="badge">
            <input
              className={`${inputClass} pl-11`}
              placeholder="Contoh: Budi Santoso"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </Field>
          <Field label="Email" icon="mail">
            <input
              className={`${inputClass} pl-11`}
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field label="Nomor Ponsel" icon="smartphone">
            <input
              className={`${inputClass} pl-11 tabular-nums`}
              inputMode="numeric"
              maxLength={14}
              placeholder="081234567890"
              value={noPonsel}
              onChange={(e) =>
                setNoPonsel(e.target.value.replace(/\D/g, "").slice(0, 14))
              }
            />
          </Field>
          <PasswordField
            label="Kata Sandi"
            hint="Minimal 8 karakter"
            autoComplete="new-password"
            placeholder="••••••••"
            value={kataSandi}
            onChange={(e) => setKataSandi(e.target.value)}
          />

          {galat && (
            <div className="flex items-start gap-2 rounded-xl bg-error-container p-3 text-on-error-container">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <p className="text-xs">{galat}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-60 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">
              person_add
            </span>
            {pending ? "Memproses…" : "Daftar"}
          </button>
        </form>

        <p className="text-xs text-on-surface-variant text-center mt-4">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-secondary font-semibold">
            Masuk di sini
          </Link>
        </p>
      </div>

      <AuthVisual
        title="Mulai perjalanan pinjaman yang aman."
        description="Daftar sebagai pengguna atau penyelenggara, lalu kelola data dan rekomendasi sesuai peran Anda."
      />
    </div>
  );
}
