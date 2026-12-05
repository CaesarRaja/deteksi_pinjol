import { requireRole } from "@/lib/auth";
import { ambilKriteria } from "@/lib/repositori";
import { Card, PageHeader, SectionTitle } from "@/components/ui";
import { KriteriaForm } from "./form";

export const instant = false;

export default async function AdminKriteriaPage() {
  await requireRole(["OJK"]);
  const kriteria = await ambilKriteria();

  return (
    <>
      <PageHeader
        kode="Kriteria & Bobot"
        badge="Kalibrasi Bobot • Metode SAW"
        title="Kriteria & Bobot Penilaian"
        description="Atur kriteria dan bobot penilaian rekomendasi. Total bobot wajib 100%. Perubahan langsung memengaruhi urutan produk pada halaman rekomendasi pengguna."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-primary-fixed bg-primary-fixed px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">tune</span>
          SAW • {kriteria.length} kriteria
        </span>
      </PageHeader>

      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-12 lg:col-span-7">
          <KriteriaForm awal={kriteria} />
        </div>
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <Card className="p-5">
            <SectionTitle label="Penjelasan" title="Arah Kriteria" icon="info" />
            <div className="flex flex-col gap-2 text-xs text-on-surface-variant leading-relaxed">
              <p>
                <strong className="text-primary">Cost</strong> — semakin kecil
                nilainya, semakin baik (contoh: bunga, biaya).
              </p>
              <p>
                <strong className="text-primary">Benefit</strong> — semakin
                besar nilainya, semakin baik (contoh: tenor, plafon).
              </p>
              <p>
                Nilai akhir dihitung dengan metode SAW, dinormalisasi 0–1 lalu
                diskalakan menjadi 0–100.
              </p>
              <p>
                Bobot dasar akan disesuaikan otomatis dengan profil risiko
                pengguna (Rendah/Sedang/Tinggi) saat rekomendasi dihitung.
              </p>
            </div>
          </Card>
          <div className="rounded-xl bg-primary text-on-primary p-5">
            <span className="material-symbols-outlined text-[22px] text-primary-fixed-dim">
              policy
            </span>
            <h3 className="font-display font-semibold text-sm mt-2">
              Ketentuan OJK
            </h3>
            <p className="text-[11px] text-primary-fixed mt-1 leading-relaxed">
              Bobot kriteria merupakan kewenangan OJK. Penyelenggara tidak dapat
              mengubah kriteria penilaian.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
