import { requireRole } from "@/lib/auth";
import { ambilAuditLog } from "@/lib/repositori";
import { Card, PageHeader } from "@/components/ui";

const formatWaktu = (nilai: string): string => {
  const bersih = nilai.replace("T", " ").replace("Z", "");
  return bersih.slice(0, 16);
};

export const instant = false;

export default async function AdminAuditPage() {
  await requireRole(["OJK"]);
  const log = await ambilAuditLog(200);

  return (
    <>
      <PageHeader
        kode="Auditabilitas"
        badge="Jejak Aktivitas Sistem"
        title="Audit Log"
        description="Catatan aktivitas penting: pendaftaran, verifikasi, perubahan data penyelenggara/produk, pencabutan izin, dan permintaan rekomendasi."
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full">
          <span className="material-symbols-outlined text-[14px] text-secondary">
            history
          </span>
          {log.length} entri terakhir
        </span>
      </PageHeader>

      <Card className="overflow-hidden">
        {log.length === 0 ? (
          <p className="p-8 text-sm text-on-surface-variant text-center">
            Belum ada aktivitas tercatat.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-container-low text-[10px] uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-3 py-2">Waktu</th>
                  <th className="px-3 py-2">Aktor</th>
                  <th className="px-3 py-2">Aksi</th>
                  <th className="px-3 py-2">Entitas</th>
                  <th className="px-3 py-2">Detail</th>
                </tr>
              </thead>
              <tbody>
                {log.map((a) => (
                  <tr key={a.idAudit} className="border-t border-outline-variant/40">
                    <td className="px-3 py-2 tabular-nums whitespace-nowrap text-[10px] text-on-surface-variant">
                      {formatWaktu(a.tanggal)}
                    </td>
                    <td className="px-3 py-2 font-medium text-primary">
                      {a.namaAktor ?? "Sistem"}
                    </td>
                    <td className="px-3 py-2">
                      <span className="inline-flex items-center rounded-full bg-secondary-fixed px-2 py-0.5 text-[10px] font-semibold text-on-secondary-fixed">
                        {a.aksi}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-[11px]">
                      {a.entitas}
                      {a.idEntitas ? (
                        <span className="text-on-surface-variant">
                          {" "}
                          #{a.idEntitas}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-3 py-2 text-[10px] text-on-surface-variant max-w-[280px]">
                      {a.detail ? (
                        <code className="block break-all whitespace-pre-wrap">
                          {a.detail}
                        </code>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
