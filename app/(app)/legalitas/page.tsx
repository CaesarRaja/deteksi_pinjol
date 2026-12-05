import { requireUser } from "@/lib/auth";
import {
  ambilIzinDiperbolehkan,
  ambilRiwayatVerifikasi,
} from "@/lib/repositori";
import { Card, PageHeader, SectionTitle } from "@/components/ui";
import { ModalVerifikasi } from "@/components/ModalVerifikasi";
import { IZIN_DILARANG } from "@/lib/constants";
import { formatTanggal } from "@/lib/format";
import { LegalitasForm } from "./form";

export const instant = false;

export default async function LegalitasPage() {
  const pengguna = await requireUser();

  const header = (
    <PageHeader
      kode="Kepatuhan Legalitas"
      badge="Pencarian • Status Izin • Peringatan • Izin Aplikasi"
      title="Cek Legalitas Pinjol"
      description="Masukkan nama penyelenggara atau aplikasi pinjol untuk memeriksa status izin OJK-nya. Tambahkan daftar izin aplikasi untuk mendeteksi izin mencurigakan."
    >
      <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
        <span className="material-symbols-outlined text-[14px] text-secondary">search</span>
        Pencarian &lt; 3 detik
      </span>
    </PageHeader>
  );

  if (pengguna.statusVerifikasi !== "Terverifikasi") {
    return (
      <>
        {header}
        <ModalVerifikasi fitur="Cek Legalitas Pinjol" />
      </>
    );
  }

  const [izinDiperbolehkan, riwayat] = await Promise.all([
    ambilIzinDiperbolehkan(),
    ambilRiwayatVerifikasi(pengguna.idPengguna, { limit: 8 }),
  ]);

  return (
    <>
      {header}

      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
          <LegalitasForm />
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <Card className="p-5">
            <SectionTitle
              label="Aturan OJK • CAMILAN"
              title="Izin yang Diperbolehkan"
              icon="policy"
            />
            <p className="text-[11px] text-on-surface-variant mb-3">
              Pinjol legal hanya boleh mengakses{" "}
              <strong className="text-primary">CA</strong>mera,{" "}
              <strong className="text-primary">MI</strong>krofon, dan{" "}
              <strong className="text-primary">LAN</strong>tikan Lokasi. Izin di luar
              daftar ini ditandai sebagai mencurigakan.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {izinDiperbolehkan.map((i) => (
                <span
                  key={i}
                  className="text-[10px] bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded-full tabular-nums"
                >
                  {i}
                </span>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-error mt-3 mb-1.5">
              Dilarang keras (ciri pinjol ilegal):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {IZIN_DILARANG.map((i) => (
                <span
                  key={i}
                  className="text-[10px] bg-error-container text-on-error-container px-2 py-1 rounded-full tabular-nums"
                >
                  {i}
                </span>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <SectionTitle
              label="Riwayat"
              title="Pemeriksaan Terakhir"
              icon="history"
              right={
                <span className="text-[11px] text-on-surface-variant">
                  {riwayat.length} data
                </span>
              }
            />
            {riwayat.length === 0 ? (
              <p className="text-xs text-on-surface-variant py-4 text-center">
                Belum ada riwayat verifikasi.
              </p>
            ) : (
              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
                {riwayat.map((v) => (
                  <div
                    key={v.idRiwayat}
                    className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-low px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-primary truncate">
                        {v.namaAplikasi}
                      </p>
                      <p className="text-[10px] text-on-surface-variant">
                        {formatTanggal(v.tanggal)}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-semibold shrink-0 ${
                        v.statusLegal === "Legal"
                          ? "text-on-tertiary-container"
                          : v.statusLegal === "Menunggu Verifikasi"
                            ? "text-secondary"
                            : "text-error"
                      }`}
                    >
                      {v.statusLegal}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
