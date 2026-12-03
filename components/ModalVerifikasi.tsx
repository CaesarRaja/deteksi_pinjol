import Link from "next/link";

export function ModalVerifikasi({ fitur }: { fitur: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-verifikasi-identitas"
        className="w-full max-w-md rounded-2xl bg-surface-container-lowest p-6 shadow-2xl"
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px] text-secondary">
              fingerprint
            </span>
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
              UC-01 • Wajib
            </span>
            <h2
              id="judul-verifikasi-identitas"
              className="font-display font-bold text-xl text-primary mt-0.5"
            >
              Verifikasi Identitas Dulu
            </h2>
          </div>
        </div>

        <p className="text-sm text-on-surface-variant leading-6 mt-4">
          Fitur <strong className="text-primary">{fitur}</strong> baru bisa dibuka
          setelah identitas Anda terverifikasi. Prosesnya singkat: cocokkan email
          dan nomor ponsel yang terdaftar pada akun Anda.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/verifikasi"
            className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-on-secondary-fixed-variant text-on-secondary text-sm font-semibold px-4 py-3 rounded-xl shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">
              verified_user
            </span>
            Verifikasi Sekarang
          </Link>
          <Link
            href="/beranda"
            className="inline-flex items-center justify-center gap-2 bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-on-surface-variant">
          <span className="material-symbols-outlined text-[13px] text-secondary">
            lock
          </span>
          Data Anda dilindungi sesuai UU PDP dan standar OJK
        </p>
      </div>
    </div>
  );
}
