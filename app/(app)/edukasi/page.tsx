import { connection } from "next/server";
import { ambilMateriEdukasi } from "@/lib/repositori";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { EdukasiPanel } from "./panel";

export const instant = false;

export default async function EdukasiPage() {
  // Materi dibaca dari database pada setiap permintaan agar perubahan admin
  // langsung terlihat tanpa menunggu revalidasi cache.
  await connection();
  const materi = await ambilMateriEdukasi();

  return (
    <>
      <PageHeader
        kode="UC-05 / Edukasi Risiko"
        badge="Perlindungan Konsumen"
        title="Edukasi Risiko Pinjol Ilegal"
        description="Pilih topik untuk mempelajari ciri-ciri pinjol ilegal, pentingnya izin OJK, izin aplikasi mencurigakan, dan prinsip kemampuan bayar."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">school</span>
          {materi.length} materi tersedia
        </span>
      </PageHeader>

      {materi.length === 0 ? (
        <Card>
          <EmptyState
            icon="menu_book"
            title="Materi belum tersedia"
            description="Materi edukasi belum ditambahkan oleh admin."
          />
        </Card>
      ) : (
        <EdukasiPanel materi={materi} />
      )}
    </>
  );
}
