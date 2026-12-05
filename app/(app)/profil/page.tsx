import Link from "next/link";
import { requireRole } from "@/lib/auth";
import {
  ambilKriteria,
  ambilPenyelenggara,
  ambilProduk,
  ambilProfil,
} from "@/lib/repositori";
import { hitungRekomendasi } from "@/lib/logic";
import { PageHeader, StatusPill } from "@/components/ui";
import { ProfilForm } from "./form";

export const instant = false;

export default async function ProfilPage() {
  const pengguna = await requireRole(["Pengguna"]);
  const [profil, produk, penyelenggara, kriteria] = await Promise.all([
    ambilProfil(pengguna.idPengguna),
    ambilProduk(),
    ambilPenyelenggara(),
    ambilKriteria(),
  ]);

  // Produk acuan untuk pratinjau cicilan: produk unggulan bila profil sudah
  // ada, atau produk legal dengan bunga terendah bila belum ada.
  const legal = new Set(
    penyelenggara
      .filter((p) => p.statusLegal === "Legal")
      .map((p) => p.idPenyelenggara),
  );
  const produkLegal = produk.filter((p) => legal.has(p.idPenyelenggara));
  const unggulan = profil
    ? hitungRekomendasi(profil, produk, penyelenggara, kriteria).items[0]
    : undefined;
  const termurah = [...produkLegal].sort((a, b) => a.bunga - b.bunga)[0];
  const acuan = unggulan
    ? { nama: unggulan.namaProduk, bunga: unggulan.bunga, biaya: unggulan.biaya }
    : termurah
      ? { nama: termurah.namaProduk, bunga: termurah.bunga, biaya: termurah.biaya }
      : null;

  return (
    <>
      <PageHeader
        kode="Profil & Kebutuhan"
        badge="Validasi Kelengkapan Data"
        title="Profil & Kebutuhan Pinjaman"
        description="Isi data keuangan, kebutuhan pinjaman, dan profil risiko Anda. Sistem memvalidasi kelengkapan data sebelum menyimpannya ke database."
      >
        <StatusPill status={pengguna.statusVerifikasi} />
      </PageHeader>

      {pengguna.statusVerifikasi !== "Terverifikasi" && (
        <div className="mb-5 flex items-start gap-2 rounded-xl bg-error-container p-4 text-on-error-container">
          <span className="material-symbols-outlined text-[20px]">lock</span>
          <div>
            <p className="text-sm font-semibold">Verifikasi identitas diperlukan</p>
            <p className="text-xs mt-0.5">
              Selesaikan verifikasi identitas terlebih dahulu.{" "}
              <Link href="/verifikasi" className="underline font-semibold">
                Buka verifikasi identitas
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      <ProfilForm
        terverifikasi={pengguna.statusVerifikasi === "Terverifikasi"}
        awal={profil}
        acuan={acuan}
      />
    </>
  );
}
