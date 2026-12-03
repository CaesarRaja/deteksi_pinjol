import { requireUser } from "@/lib/auth";
import { Card, PageHeader, StatusPill } from "@/components/ui";
import { VerifikasiForm } from "./form";

export const instant = false;

export default async function VerifikasiPage() {
  const pengguna = await requireUser();

  return (
    <>
      <PageHeader
        kode="UC-01 / Kepatuhan Identitas"
        badge="RegTech OJK POJK 10/2022"
        title="Verifikasi Identitas Pengguna"
        description="Cocokkan email dan nomor ponsel Anda dengan data akun untuk membuka akses penuh ke sistem rekomendasi pinjaman online legal berizin OJK."
      >
        <Card className="p-4 flex items-center gap-3 w-full lg:w-auto">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              pengguna.statusVerifikasi === "Terverifikasi"
                ? "bg-tertiary-fixed"
                : "bg-error-container"
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                pengguna.statusVerifikasi === "Terverifikasi"
                  ? "text-on-tertiary-fixed"
                  : "text-error"
              }`}
            >
              {pengguna.statusVerifikasi === "Terverifikasi"
                ? "verified_user"
                : "gpp_maybe"}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
              Status Verifikasi
            </span>
            <div className="mt-0.5">
              <StatusPill status={pengguna.statusVerifikasi} small />
            </div>
          </div>
        </Card>
      </PageHeader>

      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-12 lg:col-span-7">
          <VerifikasiForm
            terverifikasi={pengguna.statusVerifikasi === "Terverifikasi"}
            emailAwal={pengguna.email}
            ponselAwal={pengguna.noPonsel}
          />
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
          <div className="bg-primary text-on-primary rounded-xl p-5 shadow-md relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary/20 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-fixed-dim">
                    Panduan Singkat
                  </span>
                  <h3 className="font-display font-semibold text-lg mt-1">
                    Alur Verifikasi 3 Langkah
                  </h3>
                </div>
                <span className="text-[10px] bg-primary-container text-primary-fixed px-2 py-1 rounded">
                  Wajib
                </span>
              </div>
              <div className="flex flex-col gap-2.5 mt-4">
                {[
                  { n: 1, t: "Validasi Identitas Dasar", d: "Cocokkan email dan nomor ponsel dengan data akun." },
                  { n: 2, t: "Profil & Kebutuhan Pinjaman", d: "Tentukan nominal dana, tenor, serta kemampuan bayar bulanan." },
                  { n: 3, t: "Rekomendasi Pinjol Legal OJK", d: "Dapatkan daftar penyelenggara berizin resmi OJK dengan bunga transparan." },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3 bg-primary-container/70 p-3 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-xs font-bold shrink-0">
                      {s.n}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold">{s.t}</p>
                      <p className="text-[11px] text-primary-fixed-dim mt-0.5 leading-snug">
                        {s.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-tertiary-fixed text-[22px]">
                  shield_lock
                </span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm text-primary">
                  Keamanan Data Pribadi
                </h3>
                <span className="text-[10px] text-on-tertiary-container">
                  Kepatuhan UU PDP &amp; Standar OJK
                </span>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Kata sandi disimpan dalam bentuk hash, sesi memakai cookie httpOnly, dan
              data hanya digunakan untuk pencocokan kelayakan rekomendasi. PinjolLegal{" "}
              <strong>tidak pernah</strong> mengakses kontak, galeri, atau membagikan data
              pribadi Anda.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
