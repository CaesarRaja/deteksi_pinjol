"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { masukAction } from "@/lib/actions/auth";
import { Field, inputClass } from "@/components/ui";

const akunDemo = [
  { peran: "Pengguna", email: "pengguna@demo.com", kataSandi: "Pengguna123" },
  {
    peran: "Penyelenggara",
    email: "penyelenggara@demo.com",
    kataSandi: "Penyelenggara123",
  },
  { peran: "OJK", email: "ojk@demo.com", kataSandi: "Ojk123" },
];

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

  function isiDemo(akun: (typeof akunDemo)[number]) {
    setEmail(akun.email);
    setKataSandi(akun.kataSandi);
    setGalat("");
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 sm:p-8">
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
          <Field label="Kata Sandi" icon="lock">
            <input
              className={`${inputClass} pl-11`}
              type="password"
              autoComplete="current-password"
              placeholder="Minimal 8 karakter"
              value={kataSandi}
              onChange={(e) => setKataSandi(e.target.value)}
            />
          </Field>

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

      <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-5 mt-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
          Akun demo
        </p>
        <div className="flex flex-col gap-1.5">
          {akunDemo.map((akun) => (
            <button
              key={akun.email}
              type="button"
              onClick={() => isiDemo(akun)}
              className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low hover:bg-secondary-fixed px-3 py-2 text-left transition-colors"
            >
              <span className="text-xs font-medium text-primary">{akun.peran}</span>
              <span className="text-[10px] text-on-surface-variant">
                {akun.email} / {akun.kataSandi}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
