import { requireRole } from "@/lib/auth";
import {
  ambilRiwayatRekomendasi,
  ambilRiwayatVerifikasi,
} from "@/lib/repositori";
import { PageHeader } from "@/components/ui";
import { LaporanPanel } from "./panel";

export const instant = false;

export default async function LaporanPage() {
  const pengguna = await requireRole(["Pengguna"]);
  const [verifikasi, rekomendasi] = await Promise.all([
    ambilRiwayatVerifikasi(pengguna.idPengguna, { limit: 200 }),
    ambilRiwayatRekomendasi(pengguna.idPengguna, { limit: 200 }),
  ]);

  return (
    <>
      <PageHeader
        kode="UC-06 / Laporan"
        badge="Ekspor PDF • Excel"
        title="Laporan Verifikasi & Rekomendasi"
        description="Rekap hasil verifikasi legalitas dan rekomendasi pinjaman pada periode tertentu. Pilih filter dan format ekspor yang diinginkan."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">
            description
          </span>
          ID Pengguna: {pengguna.idPengguna}
        </span>
      </PageHeader>

      <LaporanPanel
        verifikasi={verifikasi}
        rekomendasi={rekomendasi}
        pengguna={pengguna}
      />
    </>
  );
}
