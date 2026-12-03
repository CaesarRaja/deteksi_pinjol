import Link from "next/link";
import { requireRole } from "@/lib/auth";
import {
  ambilKriteria,
  ambilProfil,
  ambilRiwayatRekomendasi,
} from "@/lib/repositori";
import { bobotUntukProfil } from "@/lib/logic";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { ModalVerifikasi } from "@/components/ModalVerifikasi";
import { RekomendasiPanel } from "./panel";

export const instant = false;

export default async function RekomendasiPage() {
  const pengguna = await requireRole(["Pengguna"]);

  const header = (
    <PageHeader
      kode="UC-04 / UC-14"
      badge="SAW • Bobot OJK"
      title="Rekomendasi Pinjaman Legal"
      description="Sistem menghitung dan mengurutkan produk pinjaman dari penyelenggara berizin OJK berdasarkan profil risiko dan kemampuan bayar Anda."
    >
      <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
        <span className="material-symbols-outlined text-[14px] text-secondary">tune</span>
        Metode SAW
      </span>
    </PageHeader>
  );

  if (pengguna.statusVerifikasi !== "Terverifikasi") {
    return (
      <>
        {header}
        <ModalVerifikasi fitur="Rekomendasi Pinjaman" />
      </>
    );
  }

  const [profil, kriteria, riwayat] = await Promise.all([
    ambilProfil(pengguna.idPengguna),
    ambilKriteria(),
    ambilRiwayatRekomendasi(pengguna.idPengguna, { limit: 6 }),
  ]);

  const bobot = profil ? bobotUntukProfil(profil.profilRisiko, kriteria) : [];

  return (
    <>
      {header}

      {!profil ? (
        <Card>
          <EmptyState
            icon="person_outline"
            title="Profil belum tersimpan"
            description="Lengkapi profil dan kebutuhan pinjaman (UC-02) terlebih dahulu untuk mendapatkan rekomendasi."
            action={
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 bg-secondary text-on-secondary text-sm font-semibold px-4 py-2.5 rounded-xl"
              >
                Isi Profil Sekarang
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            }
          />
        </Card>
      ) : (
        <RekomendasiPanel profil={profil} bobotAwal={bobot} riwayat={riwayat} />
      )}
    </>
  );
}
