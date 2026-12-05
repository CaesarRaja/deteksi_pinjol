"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { AuthVisual } from "@/components/AuthVisual";
import { PasswordField } from "@/components/PasswordField";
import { Field, inputClass } from "@/components/ui";
import { masukAction } from "@/lib/actions/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [galat, setGalat] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setGalat("");
    startTransition(async () => {
      const hasil = await masukAction({ email, kataSandi });
      if (!hasil.ok) setGalat(hasil.pesan);
    });
  }

  return (
    <div className="w-full max-w-5xl grid overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm lg:grid-cols-2">
      <div className="p-6 sm:p-10">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
          Masuk
        </span>
        <h1 className="font-display font-bold text-2xl text-primary mt-1">
          Selamat datang kembali
        </h1>
        <p className="text-sm text-on-surface-variant mt-1 mb-5">
          Masuk untuk mengakses dashboard sesuai peran Anda.
        </p>

        <form onSubmit={submit} className="flex flex-col gap-4">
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
          <PasswordField
            label="Kata Sandi"
            autoComplete="current-password"
            placeholder="Minimal 8 karakter"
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
            <span className="material-symbols-outlined text-[18px]">login</span>
            {pending ? "Memproses…" : "Masuk"}
          </button>
        </form>

        <p className="text-xs text-on-surface-variant text-center mt-4">
          Belum punya akun?{" "}
          <Link href="/register" className="text-secondary font-semibold">
            Daftar di sini
          </Link>
        </p>
      </div>

      <AuthVisual
        title="Pinjaman aman, data terlindungi."
        description="Cek legalitas, kelola profil risiko, dan dapatkan rekomendasi pinjaman berizin OJK."
      />
    </div>
  );
}
