export const formatRupiah = (value: number): string =>
  "Rp" + value.toLocaleString("id-ID");

export const formatTanggal = (iso: string): string => {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/** Tanggal hari ini menurut zona waktu Indonesia (WIB), format YYYY-MM-DD. */
export const hariIni = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(
    new Date(),
  );
