import { requireRole } from "@/lib/auth";
import { ambilPenyelenggara, ambilProduk } from "@/lib/repositori";
import { Card, PageHeader } from "@/components/ui";
import { IzinDicabutList } from "./list";

export const instant = false;

export default async function AdminIzinDicabutPage() {
  await requireRole(["OJK"]);
  const [semuaPenyelenggara, semuaProduk] = await Promise.all([
    ambilPenyelenggara(),
    ambilProduk(),
  ]);

  const dicabut = semuaPenyelenggara.filter((p) => p.statusLegal === "Ilegal");

  return (
    <>
      <PageHeader
        kode="Izin Dicabut"
        badge="Pengawasan & Sanksi"
        title="Izin Dicabut"
        description="Daftar penyelenggara yang izinnya telah dicabut OJK. Produk dari penyelenggara ini otomatis dikeluarkan dari hasil rekomendasi pengguna."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-error-container bg-error-container px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">block</span>
          {dicabut.length} izin dicabut
        </span>
      </PageHeader>

      {dicabut.length === 0 ? (
        <Card>
          <div className="p-8 text-center">
            <span className="material-symbols-outlined text-[36px] text-on-tertiary-container">
              verified_user
            </span>
            <p className="mt-2 text-sm font-semibold text-primary">
              Tidak ada izin yang dicabut
            </p>
            <p className="text-xs text-on-surface-variant mt-1">
              Seluruh penyelenggara terdaftar saat ini berstatus Legal.
            </p>
          </div>
        </Card>
      ) : (
        <IzinDicabutList
          data={dicabut.map((p) => ({
            ...p,
            jumlahProduk: semuaProduk.filter(
              (pr) => pr.idPenyelenggara === p.idPenyelenggara,
            ).length,
          }))}
        />
      )}
    </>
  );
}
