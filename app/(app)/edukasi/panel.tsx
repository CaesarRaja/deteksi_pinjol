"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import type { MateriEdukasi } from "@/lib/types";

export function EdukasiPanel({ materi }: { materi: MateriEdukasi[] }) {
  const [aktif, setAktif] = useState(materi[0]?.idMateri ?? "");
  const terpilih = materi.find((m) => m.idMateri === aktif) ?? materi[0];

  return (
    <div className="grid grid-cols-12 gap-5 items-start">
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-2">
        {materi.map((m) => (
          <button
            key={m.idMateri}
            onClick={() => setAktif(m.idMateri)}
            className={`text-left rounded-xl p-4 transition-all ${
              aktif === m.idMateri
                ? "bg-primary text-on-primary shadow-md"
                : "bg-surface-container-lowest shadow-sm hover:shadow-md"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`material-symbols-outlined text-[22px] shrink-0 ${
                  aktif === m.idMateri ? "text-primary-fixed-dim" : "text-secondary"
                }`}
              >
                {m.ikon}
              </span>
              <div>
                <p
                  className={`font-display font-semibold text-sm ${
                    aktif === m.idMateri ? "text-on-primary" : "text-primary"
                  }`}
                >
                  {m.topik}
                </p>
                <p
                  className={`text-[11px] mt-0.5 leading-snug ${
                    aktif === m.idMateri
                      ? "text-primary-fixed-dim"
                      : "text-on-surface-variant"
                  }`}
                >
                  {m.ringkasan}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="col-span-12 lg:col-span-8">
        {terpilih ? (
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  {terpilih.ikon}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
                  ID Materi: {terpilih.idMateri}
                </span>
                <h2 className="font-display font-semibold text-xl text-primary">
                  {terpilih.topik}
                </h2>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {terpilih.isi.map((paragraf, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg bg-surface-container-low p-3.5"
                >
                  <span className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[10px] font-bold shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm text-on-surface leading-relaxed">{paragraf}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-tertiary-fixed p-4 flex items-start gap-3">
              <span className="material-symbols-outlined text-on-tertiary-fixed text-[20px] shrink-0">
                lightbulb
              </span>
              <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed">
                <strong>Ingat:</strong> Selalu periksa legalitas aplikasi di menu Cek
                Legalitas sebelum memberikan data pribadi Anda.
              </p>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
