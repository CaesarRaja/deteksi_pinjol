import { connection } from "next/server";
import { penggunaSaatIni } from "@/lib/auth";
import { LandingFooter } from "@/components/LandingFooter";
import { LandingHeader } from "@/components/LandingHeader";

export const instant = false;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Header bergantung pada sesi pengguna, jadi render per permintaan.
  await connection();

  let sudahMasuk = false;

  try {
    sudahMasuk = Boolean(await penggunaSaatIni());
  } catch {
    // Header tetap tampil sebagai pengunjung bila sesi/database belum siap.
    sudahMasuk = false;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingHeader sudahMasuk={sudahMasuk} />
      <main className="flex-1">{children}</main>
      <LandingFooter sudahMasuk={sudahMasuk} />
    </div>
  );
}
