/** Izin yang secara eksplisit melanggar aturan CAMILAN OJK. */
export const IZIN_DILARANG: string[] = [
  "READ_CONTACTS",
  "WRITE_CONTACTS",
  "READ_SMS",
  "RECEIVE_SMS",
  "READ_EXTERNAL_STORAGE",
  "WRITE_EXTERNAL_STORAGE",
  "READ_CALL_LOG",
  "CALL_LOG",
];

/** Label peran yang ditampilkan di UI. */
export const LABEL_PERAN: Record<string, string> = {
  Pengguna: "Pengguna",
  Penyelenggara: "Penyelenggara Pinjol",
  OJK: "OJK / Admin",
};
