import { requireRole } from "@/lib/auth";
import { ambilPenyelenggara, ambilProduk } from "@/lib/repositori";
import { PageHeader } from "@/components/ui";
import { ProdukManager } from "./manager";

export const instant = false;

export default async function AdminProdukPage() {
  const pengguna = await requireRole(["Penyelenggara", "OJK"]);
  const filter =
    pengguna.peran === "Penyelenggara"
      ? { idPemilik: pengguna.idPengguna }
      : undefined;

  const [data, penyelenggara] = await Promise.all([
    ambilProduk(filter),
    ambilPenyelenggara(filter),
  ]);

  return (
    <>
      <PageHeader
        kode="UC-07 • Registrasi Produk"
        badge="Katalog Produk Pinjaman"
        title="Produk Pinjaman"
        description={
          pengguna.peran === "OJK"
            ? "Kelola produk pinjaman dari seluruh penyelenggara. Produk dari penyelenggara legal otomatis masuk ke perhitungan rekomendasi SAW."
            : "Kelola produk pinjaman milik penyelenggara Anda. Produk hanya masuk rekomendasi pengguna selama izin penyelenggara masih Legal."
        }
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">
            inventory_2
          </span>
          {data.length} produk
        </span>
      </PageHeader>

      <ProdukManager data={data} penyelenggara={penyelenggara} />
    </>
  );
}
