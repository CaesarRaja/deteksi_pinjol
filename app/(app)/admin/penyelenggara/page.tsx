import { requireRole } from "@/lib/auth";
import { ambilPenyelenggara } from "@/lib/repositori";
import { PageHeader } from "@/components/ui";
import { PenyelenggaraManager } from "./manager";

export const instant = false;

export default async function AdminPenyelenggaraPage() {
  const pengguna = await requireRole(["Penyelenggara", "OJK"]);
  const peran: "Penyelenggara" | "OJK" =
    pengguna.peran === "OJK" ? "OJK" : "Penyelenggara";
  const data = await ambilPenyelenggara(
    peran === "Penyelenggara"
      ? { idPemilik: pengguna.idPengguna }
      : undefined,
  );

  return (
    <>
      <PageHeader
        kode={peran === "OJK" ? "Data Penyelenggara" : "Penyelenggara Saya"}
        badge="Portal Regulasi OJK"
        title={
          peran === "OJK"
            ? "Data Penyelenggara"
            : "Penyelenggara Saya"
        }
        description={
          peran === "OJK"
            ? "Kelola seluruh penyelenggara fintech lending, perbarui nomor izin, dan cabut izin penyelenggara yang melanggar ketentuan OJK."
            : "Kelola data penyelenggara milik akun Anda. Perubahan nomor izin dan nama aplikasi langsung memengaruhi hasil verifikasi pengguna."
        }
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1.5 rounded-full font-medium">
          <span className="material-symbols-outlined text-[14px]">
            verified_user
          </span>
          {data.length} penyelenggara
        </span>
      </PageHeader>

      <PenyelenggaraManager data={data} peran={peran} />
    </>
  );
}
