import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { ambilProfil } from "@/lib/repositori";
import { PageHeader, StatusPill } from "@/components/ui";
import { ProfilForm } from "./form";

export const instant = false;

export default async function ProfilPage() {
  const pengguna = await requireRole(["Pengguna"]);
  const profil = await ambilProfil(pengguna.idPengguna);

  return (
    <>
      <PageHeader
        kode="UC-02 / UC-10"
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
              Selesaikan UC-01 terlebih dahulu.{" "}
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
      />
    </>
  );
}
