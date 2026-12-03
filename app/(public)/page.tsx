import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { penggunaSaatIni } from "@/lib/auth";
import { ambilMateriEdukasi, ambilStatistikDashboard } from "@/lib/repositori";
import type { StatistikDashboard } from "@/lib/types";

export const instant = false;

export const metadata: Metadata = {
  title: "PinjolLegal — Cek Legalitas & Rekomendasi Pinjaman Online Legal",
  description:
    "Periksa izin OJK aplikasi pinjol, hitung kemampuan bayar, dan dapatkan rekomendasi pinjaman online legal sesuai profil risiko Anda.",
};

type MateriRingkas = {
  idMateri: string;
  topik: string;
  ringkasan: string;
  ikon: string;
};

const statistikFallback: StatistikDashboard = {
  penyelenggaraLegal: 5,
  penyelenggaraIlegal: 1,
  totalProduk: 6,
  totalKriteria: 4,
  totalVerifikasi: 0,
  totalRekomendasi: 0,
};

const materiFallback: MateriRingkas[] = [
  {
    idMateri: "1",
    topik: "Ciri-Ciri Pinjol Ilegal",
    ringkasan:
      "Kenali tanda-tanda aplikasi pinjaman online yang tidak berizin OJK.",
    ikon: "gpp_maybe",
  },
  {
    idMateri: "2",
    topik: "Pentingnya Izin OJK",
    ringkasan:
      "Mengapa izin resmi OJK menjadi syarat utama pinjaman online yang aman.",
    ikon: "verified_user",
  },
  {
    idMateri: "3",
    topik: "Kemampuan Membayar",
    ringkasan:
      "Prinsip menghitung cicilan agar pinjaman tidak memberatkan keuangan bulanan.",
    ikon: "savings",
  },
];

const fitur = [
  {
    ikon: "gpp_maybe",
    judul: "Cek Legalitas",
    deskripsi:
      "Cocokkan nama aplikasi dengan daftar izin OJK dan temukan izin yang mencurigakan.",
    warna: "bg-secondary-fixed text-on-secondary-fixed",
  },
  {
    ikon: "recommend",
    judul: "Rekomendasi SAW",
    deskripsi:
      "Peringkat produk legal berdasarkan bunga, biaya, tenor, dan plafon yang sesuai kebutuhan.",
    warna: "bg-tertiary-fixed text-on-tertiary-fixed",
  },
  {
    ikon: "monitoring",
    judul: "Profil Risiko",
    deskripsi:
      "Hitung rasio cicilan dari penghasilan dan pengeluaran sebelum mengajukan pinjaman.",
    warna: "bg-primary-fixed text-on-primary-fixed",
  },
  {
    ikon: "school",
    judul: "Edukasi Risiko",
    deskripsi:
      "Pelajari ciri pinjol ilegal, izin aplikasi mencurigakan, dan perlindungan konsumen.",
    warna: "bg-secondary-container text-on-secondary-container",
  },
  {
    ikon: "description",
    judul: "Laporan Riwayat",
    deskripsi:
      "Riwayat verifikasi dan rekomendasi tersusun rapi dan siap diunduh sebagai laporan.",
    warna: "bg-surface-container-high text-primary",
  },
  {
    ikon: "admin_panel_settings",
    judul: "Portal OJK",
    deskripsi:
      "Pengawasan data penyelenggara, produk, kriteria bobot, dan jejak audit sistem.",
    warna: "bg-error-container text-on-error-container",
  },
];

const langkah = [
  {
    ikon: "fingerprint",
    judul: "Verifikasi identitas",
    deskripsi: "Cocokkan email dan nomor ponsel agar akun Anda terverifikasi.",
  },
  {
    ikon: "person_outline",
    judul: "Isi profil & kebutuhan",
    deskripsi: "Tentukan penghasilan, pengeluaran, nominal pinjaman, dan tenor.",
  },
  {
    ikon: "gpp_maybe",
    judul: "Cek legalitas",
    deskripsi: "Periksa izin OJK aplikasi pinjol yang sedang Anda pertimbangkan.",
  },
  {
    ikon: "recommend",
    judul: "Terima rekomendasi",
    deskripsi: "Lihat peringkat produk legal beserta nilai dan alasan penilaiannya.",
  },
];

const poinAman = [
  {
    ikon: "verified_user",
    judul: "Mengacu pada izin OJK",
    deskripsi:
      "Status legalitas penyelenggara menjadi dasar utama sebelum produk ditampilkan.",
  },
  {
    ikon: "lock",
    judul: "Data pribadi dilindungi",
    deskripsi:
      "Sesi disimpan dengan cookie httpOnly dan kata sandi di-hash, sejalan dengan UU PDP.",
  },
  {
    ikon: "receipt_long",
    judul: "Bunga dan biaya transparan",
    deskripsi:
      "Setiap rekomendasi menampilkan bunga, biaya, tenor, dan plafon secara terbuka.",
  },
  {
    ikon: "history",
    judul: "Dapat diaudit",
    deskripsi:
      "Perubahan data penyelenggara, produk, dan kriteria tercatat dalam audit log.",
  },
];

const faq = [
  {
    t: "Apakah PinjolLegal menyalurkan pinjaman?",
    j: "Tidak. PinjolLegal adalah sistem rekomendasi dan verifikasi legalitas. Pinjaman tetap diajukan langsung kepada penyelenggara berizin OJK yang Anda pilih.",
  },
  {
    t: "Dari mana data izin penyelenggara berasal?",
    j: "Data penyelenggara, produk, dan status izin dikelola melalui portal OJK/admin di dalam sistem. Status izin dapat berubah, jadi selalu periksa kembali sebelum bertransaksi.",
  },
  {
    t: "Bagaimana rekomendasi dihitung?",
    j: "Rekomendasi memakai metode Simple Additive Weighting (SAW) dengan kriteria bunga, biaya, tenor, dan plafon. Bobot setiap kriteria dapat disesuaikan oleh OJK/admin.",
  },
  {
    t: "Apakah data saya aman?",
    j: "Sesi disimpan pada cookie httpOnly dengan token yang di-hash, kata sandi memakai bcrypt, dan data hanya dapat diakses sesuai peran pengguna.",
  },
  {
    t: "Apakah menggunakan PinjolLegal gratis?",
    j: "Ya. Pemeriksaan legalitas, profil risiko, edukasi, dan rekomendasi dapat digunakan tanpa biaya.",
  },
];

function JudulBagian({
  label,
  judul,
  deskripsi,
  align = "center",
}: {
  label: string;
  judul: string;
  deskripsi?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
        {label}
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
        {judul}
      </h2>
      {deskripsi && (
        <p className="mt-3 text-sm leading-6 text-on-surface-variant">{deskripsi}</p>
      )}
    </div>
  );
}

function HasilCek({
  nama,
  keterangan,
  legal,
}: {
  nama: string;
  keterangan: string;
  legal: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-outline-variant/50 bg-surface-container-lowest px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-primary">{nama}</p>
        <p className="text-[9px] text-on-surface-variant">{keterangan}</p>
      </div>
      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold ${
          legal
            ? "bg-tertiary-fixed text-on-tertiary-fixed"
            : "bg-error-container text-on-error-container"
        }`}
      >
        <span className="material-symbols-outlined text-[11px]">
          {legal ? "verified" : "gpp_maybe"}
        </span>
        {legal ? "Legal" : "Ilegal"}
      </span>
    </div>
  );
}

function MockupHero() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -left-8 top-8 h-40 w-40 rounded-full bg-tertiary-fixed/40 blur-2xl" />
      <div className="absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-secondary-fixed/60 blur-2xl" />

      <div className="relative rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-4 shadow-xl sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="material-symbols-outlined text-[16px] text-on-primary">
                verified_user
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-primary">
                Pemeriksaan Legalitas
              </p>
              <p className="text-[9px] text-on-surface-variant">Data izin OJK</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-tertiary-fixed px-2 py-1 text-[9px] font-semibold text-on-tertiary-fixed">
            <span className="h-1.5 w-1.5 rounded-full bg-on-tertiary-container" />
            Live
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-outline-variant/60 bg-surface-container-low px-3 py-2.5">
          <span className="material-symbols-outlined text-[16px] text-outline">
            search
          </span>
          <span className="text-[11px] text-on-surface-variant">
            Cari nama aplikasi pinjol…
          </span>
        </div>

        <div className="mt-3 space-y-2">
          <HasilCek
            nama="Dana Cepat Nusantara"
            keterangan="Izin OJK • POJK 10/2022"
            legal
          />
          <HasilCek
            nama="PinjamCepat Instan"
            keterangan="Tidak terdaftar OJK"
            legal={false}
          />
        </div>

        <div className="mt-4 border-t border-outline-variant/50 pt-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
              Rekomendasi teratas
            </p>
            <span className="text-[9px] text-on-surface-variant">Skor SAW</span>
          </div>
          <div className="mt-2 rounded-xl bg-surface-container-low p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-primary">
                  Dana Cepat Nusantara
                </p>
                <p className="text-[9px] text-on-surface-variant">
                  Bunga 12% / tahun • Tenor 12 bln
                </p>
              </div>
              <span className="font-display text-sm font-bold text-secondary">
                0,92
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-container-high">
              <div className="h-full w-[92%] rounded-full bg-secondary" />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-surface-container-low px-3 py-2">
          <div className="flex items-center gap-1.5 text-[9px] font-semibold text-on-surface-variant">
            <span className="material-symbols-outlined text-[13px] text-secondary">
              monitoring
            </span>
            Kemampuan bayar
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display text-[11px] font-bold text-primary">
              28%
            </span>
            <div className="h-1.5 w-16 rounded-full bg-surface-container-high">
              <div className="h-full w-[28%] rounded-full bg-on-tertiary-container" />
            </div>
            <span className="text-[9px] font-semibold text-on-tertiary-container">
              Aman
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function LandingPage() {
  // Statistik dan materi dibaca dari database pada setiap permintaan.
  await connection();

  let statistik = statistikFallback;
  let semuaMateri: MateriRingkas[] = materiFallback;
  let sudahMasuk = false;

  try {
    const [statistikDb, materiDb] = await Promise.all([
      ambilStatistikDashboard(),
      ambilMateriEdukasi(),
    ]);
    statistik = statistikDb;
    if (materiDb.length > 0) semuaMateri = materiDb;
  } catch {
    // Database belum siap: landing tetap tampil dengan data cadangan.
  }

  try {
    sudahMasuk = Boolean(await penggunaSaatIni());
  } catch {
    sudahMasuk = false;
  }

  const materiTampil = semuaMateri.slice(0, 3);
  const tautanMateri = sudahMasuk ? "/edukasi" : "/login";
  const tautanUtama = sudahMasuk ? "/beranda" : "/register";
  const labelUtama = sudahMasuk ? "Buka Dashboard" : "Mulai Sekarang";

  const statistikItems = [
    {
      ikon: "account_balance",
      nilai: statistik.penyelenggaraLegal,
      label: "Penyelenggara legal",
      sub: "terdaftar OJK",
    },
    {
      ikon: "payments",
      nilai: statistik.totalProduk,
      label: "Produk pinjaman",
      sub: "dalam katalog",
    },
    {
      ikon: "tune",
      nilai: statistik.totalKriteria,
      label: "Kriteria penilaian",
      sub: "metode SAW",
    },
    {
      ikon: "school",
      nilai: semuaMateri.length,
      label: "Materi edukasi",
      sub: "siap dipelajari",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(60% 60% at 82% 8%, rgba(29,78,216,0.14), transparent 70%), radial-gradient(45% 45% at 8% 28%, rgba(78,222,163,0.14), transparent 70%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-2 lg:items-center lg:pb-24 lg:pt-36">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-container-lowest px-3 py-1.5 text-[11px] font-medium text-on-surface-variant shadow-sm">
              <span className="material-symbols-outlined text-[14px] text-secondary">
                verified_user
              </span>
              RegTech • POJK 10/2022 • UU PDP
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-primary sm:text-5xl">
              Pinjaman online{" "}
              <span className="text-secondary">legal</span>, tanpa jebakan
              pinjol ilegal.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-on-surface-variant sm:text-lg">
              PinjolLegal memverifikasi izin OJK, menghitung kemampuan bayar, dan
              memberi rekomendasi produk pinjaman legal dengan metode SAW —
              transparan dan sesuai profil Anda.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={tautanUtama}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3.5 text-sm font-semibold text-on-secondary shadow-sm transition-colors hover:bg-on-secondary-fixed-variant"
              >
                {labelUtama}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href="#cara-kerja"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  play_circle
                </span>
                Pelajari Cara Kerja
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-on-surface-variant">
              {[
                { ikon: "verified_user", teks: "Berizin OJK" },
                { ikon: "lock", teks: "Data terenkripsi" },
                { ikon: "bolt", teks: "Gratis & cepat" },
              ].map((item) => (
                <li key={item.teks} className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-on-tertiary-container">
                    {item.ikon}
                  </span>
                  {item.teks}
                </li>
              ))}
            </ul>
          </div>

          <MockupHero />
        </div>
      </section>

      {/* Statistik */}
      <section className="border-y border-outline-variant/50 bg-surface-container-low">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {statistikItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  {item.ikon}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
                  {item.label}
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-primary tabular-nums">
                {item.nilai}
              </p>
              <p className="text-[10px] text-on-surface-variant">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fitur */}
      <section id="fitur" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <JudulBagian
            label="Fitur utama"
            judul="Semua yang Anda butuhkan sebelum meminjam."
            deskripsi="Dari memeriksa izin hingga memilih produk, setiap langkah dirancang agar keputusan finansial Anda lebih aman."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fitur.map((item) => (
              <article
                key={item.judul}
                className="group rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.warna}`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {item.ikon}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-primary">
                  {item.judul}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-on-surface-variant">
                  {item.deskripsi}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cara kerja */}
      <section
        id="cara-kerja"
        className="relative scroll-mt-24 overflow-hidden bg-primary py-16 text-on-primary sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(50% 60% at 90% 10%, rgba(29,78,216,0.35), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(111,251,190,0.12), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-tertiary-fixed">
              Cara kerja
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Empat langkah menuju pinjaman yang aman.
            </h2>
            <p className="mt-3 text-sm leading-6 text-primary-fixed-dim">
              Tidak perlu menebak-nebak. Ikuti alur yang sama setiap kali Anda
              mempertimbangkan aplikasi pinjaman online.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {langkah.map((item, indeks) => (
              <div
                key={item.judul}
                className="rounded-2xl border border-white/10 bg-primary-container/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tertiary-fixed font-display text-sm font-bold text-on-tertiary-fixed">
                    {indeks + 1}
                  </div>
                  <span className="material-symbols-outlined text-[20px] text-primary-fixed-dim">
                    {item.ikon}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">
                  {item.judul}
                </h3>
                <p className="mt-1 text-xs leading-5 text-primary-fixed-dim">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mengapa */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <JudulBagian
              align="left"
              label="Mengapa PinjolLegal"
              judul="Keputusan pinjaman yang transparan, bukan tebakan."
              deskripsi="Kami menggabungkan data izin, profil keuangan, dan penilaian berbobot agar Anda melihat alasan di balik setiap rekomendasi."
            />

            <ul className="mt-7 space-y-4">
              {poinAman.map((item) => (
                <li key={item.judul} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tertiary-fixed">
                    <span className="material-symbols-outlined text-[18px] text-on-tertiary-fixed">
                      {item.ikon}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.judul}</p>
                    <p className="mt-0.5 text-xs leading-5 text-on-surface-variant">
                      {item.deskripsi}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-outline-variant/60 bg-surface-container-lowest p-6 shadow-sm">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary-fixed/60 blur-2xl"
            />
            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
                  Ilustrasi penilaian
                </p>
                <span className="rounded-full bg-tertiary-fixed px-2.5 py-1 text-[10px] font-semibold text-on-tertiary-fixed">
                  SAW
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-primary">
                Bobot kriteria
              </h3>

              <div className="mt-4 space-y-3">
                {[
                  { nama: "Bunga", bobot: 30, warna: "bg-secondary" },
                  { nama: "Biaya", bobot: 25, warna: "bg-on-tertiary-container" },
                  { nama: "Tenor", bobot: 20, warna: "bg-primary" },
                  { nama: "Plafon", bobot: 25, warna: "bg-secondary-container" },
                ].map((kriteria) => (
                  <div key={kriteria.nama}>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-on-surface-variant">
                        {kriteria.nama}
                      </span>
                      <span className="tabular-nums text-on-surface-variant">
                        {kriteria.bobot}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-surface-container-high">
                      <div
                        className={`h-full rounded-full ${kriteria.warna}`}
                        style={{ width: `${kriteria.bobot}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-surface-container-low p-3 text-[10px] leading-5 text-on-surface-variant">
                Angka di atas adalah ilustrasi. Bobot final ditentukan oleh
                OJK/admin melalui menu Kriteria & Bobot sehingga penilaian dapat
                diaudit dan disesuaikan dengan kebijakan.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Edukasi */}
      <section
        id="edukasi"
        className="scroll-mt-24 border-y border-outline-variant/50 bg-surface-container-low py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <JudulBagian
              align="left"
              label="Edukasi"
              judul="Kenali risikonya sebelum meminjam."
              deskripsi="Materi singkat yang membantu Anda mengenali pinjol ilegal dan mengelola pinjaman dengan bijak."
            />
            <Link
              href={tautanMateri}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-secondary transition-colors hover:text-on-secondary-fixed-variant"
            >
              Lihat semua materi
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {materiTampil.map((materi) => (
              <article
                key={materi.idMateri}
                className="flex flex-col rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-fixed text-secondary">
                  <span className="material-symbols-outlined text-[20px]">
                    {materi.ikon}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-primary">
                  {materi.topik}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-on-surface-variant">
                  {materi.ringkasan}
                </p>
                <Link
                  href={tautanMateri}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-secondary"
                >
                  Baca materi
                  <span className="material-symbols-outlined text-[15px]">
                    arrow_forward
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <JudulBagian
              align="left"
              label="FAQ"
              judul="Pertanyaan yang sering diajukan."
              deskripsi="Belum menemukan jawaban? Masuk ke akun Anda untuk melihat panduan lengkap di dalam aplikasi."
            />
            <Link
              href={sudahMasuk ? "/beranda" : "/login"}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-surface-container-low px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-surface-container"
            >
              <span className="material-symbols-outlined text-[16px] text-secondary">
                login
              </span>
              {sudahMasuk ? "Kembali ke dashboard" : "Masuk untuk panduan lengkap"}
            </Link>
          </div>

          <div className="space-y-3">
            {faq.map((item, indeks) => (
              <details
                key={item.t}
                open={indeks === 0}
                className="group rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-primary">{item.t}</span>
                  <span className="material-symbols-outlined shrink-0 text-[20px] text-secondary transition-transform group-open:rotate-45">
                    add
                  </span>
                </summary>
                <p className="mt-3 text-xs leading-6 text-on-surface-variant">
                  {item.j}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center text-on-primary sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(45% 60% at 15% 0%, rgba(29,78,216,0.45), transparent 70%), radial-gradient(40% 55% at 90% 100%, rgba(111,251,190,0.16), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium text-primary-fixed">
              <span className="material-symbols-outlined text-[14px] text-tertiary-fixed">
                savings
              </span>
              Gratis • Tanpa biaya tersembunyi
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Siap cek pinjol sebelum meminjam?
            </h2>
            <p className="mt-3 text-sm leading-6 text-primary-fixed-dim">
              Buat akun, lengkapi profil, dan mulai verifikasi legalitas dalam
              hitungan menit.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={tautanUtama}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-tertiary-fixed px-5 py-3.5 text-sm font-semibold text-on-tertiary-fixed shadow-sm transition-colors hover:bg-tertiary-fixed-dim"
              >
                {labelUtama}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href="#cara-kerja"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-white/10"
              >
                Pelajari cara kerja
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
