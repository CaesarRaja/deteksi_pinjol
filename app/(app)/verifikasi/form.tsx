"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { verifikasiIdentitasAction } from "@/lib/actions/profil";
import { Card, Field, SectionTitle, inputClass } from "@/components/ui";
import { POLA_EMAIL, POLA_PONSEL } from "@/lib/validasi";

export function VerifikasiForm({
  terverifikasi,
  emailAwal,
  ponselAwal,
}: {
  terverifikasi: boolean;
  emailAwal: string;
  ponselAwal: string;
}) {
  const [email, setEmail] = useState(emailAwal);
  const [noPonsel, setNoPonsel] = useState(ponselAwal);
  const [touched, setTouched] = useState(false);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const validEmail = POLA_EMAIL.test(email.trim());
  const validPonsel = POLA_PONSEL.test(noPonsel.trim());

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!validEmail || !validPonsel) return;
    setPesan(null);
    startTransition(async () => {
      const hasil = await verifikasiIdentitasAction({ email, noPonsel });
      setPesan({ ok: hasil.ok, teks: hasil.pesan });
    });
  }

  return (
    <Card className="p-5 sm:p-6 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-secondary/5 pointer-events-none" />
      <SectionTitle label="Formulir Validasi" title="Data Identitas Utama" icon="badge" />

      {terverifikasi ? (
        <div className="relative z-10 bg-tertiary-fixed rounded-xl p-4 flex items-start gap-3">
          <span
            className="material-symbols-outlined text-on-tertiary-fixed text-[22px] shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified
          </span>
          <div>
            <p className="font-semibold text-sm text-on-tertiary-fixed">
              Identitas sudah terverifikasi
            </p>
            <p className="text-xs text-on-tertiary-fixed-variant mt-1">
              Akun <strong>{emailAwal}</strong> telah tervalidasi. Lanjutkan ke tahap
              Profil &amp; Kebutuhan Pinjaman.
            </p>
            <Link
              href="/profil"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-on-tertiary-fixed underline"
            >
              Lanjut isi profil
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      ) : (
        <form className="flex flex-col gap-4 relative z-10" onSubmit={submit} noValidate>
          <Field
            label="Email Aktif"
            hint="Sesuai akun terdaftar"
            icon="mail"
            error={touched && !validEmail ? "Masukkan alamat email aktif yang valid." : undefined}
          >
            <input
              className={`${inputClass} pl-11`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field
            label="Nomor Ponsel Aktif"
            hint="Diawali 08"
            icon="smartphone"
            error={
              touched && !validPonsel
                ? "Nomor ponsel harus diawali 08 dan terdiri dari 10–14 digit."
                : undefined
            }
          >
            <input
              className={`${inputClass} pl-11 tabular-nums`}
              inputMode="numeric"
              maxLength={14}
              value={noPonsel}
              onChange={(e) =>
                setNoPonsel(e.target.value.replace(/\D/g, "").slice(0, 14))
              }
            />
          </Field>

          {pesan && (
            <div
              className={`flex items-start gap-2 rounded-xl p-3 ${
                pesan.ok
                  ? "bg-tertiary-fixed text-on-tertiary-fixed"
                  : "bg-error-container text-on-error-container"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {pesan.ok ? "check_circle" : "error"}
              </span>
              <p className="text-xs">{pesan.teks}</p>
            </div>
          )}

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="submit"
              disabled={pending}
              className="bg-secondary hover:bg-on-secondary-fixed-variant disabled:opacity-60 text-on-secondary text-sm font-semibold px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">
                verified_user
              </span>
              {pending ? "Memverifikasi…" : "Verifikasi Identitas"}
            </button>
            <div className="flex items-center gap-1.5 text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                lock
              </span>
              <span className="text-[11px]">Sesi terenkripsi &amp; cookie httpOnly</span>
            </div>
          </div>
        </form>
      )}
    </Card>
  );
}
