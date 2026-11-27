"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  daftarPenyelenggara as seedPenyelenggara,
  daftarProduk as seedProduk,
  hariIni,
  kriteriaAwal,
  penggunaAwal,
} from "@/lib/data";
import type {
  HasilRekomendasi,
  HasilVerifikasi,
  Kriteria,
  Penyelenggara,
  ProfilPinjaman,
  Pengguna,
  ProdukPinjaman,
} from "@/lib/types";

type State = {
  pengguna: Pengguna;
  profil: ProfilPinjaman | null;
  verifikasi: HasilVerifikasi[];
  rekomendasi: HasilRekomendasi[];
  penyelenggara: Penyelenggara[];
  produk: ProdukPinjaman[];
  kriteria: Kriteria[];
};

type Store = State & {
  verifikasiIdentitas: (data: {
    idPengguna: string;
    email: string;
    noPonsel: string;
  }) => boolean;
  simpanProfil: (profil: ProfilPinjaman) => void;
  tambahVerifikasi: (h: HasilVerifikasi) => void;
  tambahRekomendasi: (h: HasilRekomendasi) => void;
  simpanPenyelenggara: (p: Penyelenggara) => void;
  simpanProduk: (p: ProdukPinjaman) => void;
  perbaruiKriteria: (k: Kriteria[]) => void;
  nonaktifkan: (id: string) => boolean;
  resetData: () => void;
};

const initialState: State = {
  pengguna: penggunaAwal,
  profil: null,
  verifikasi: [],
  rekomendasi: [],
  penyelenggara: seedPenyelenggara,
  produk: seedProduk,
  kriteria: kriteriaAwal,
};

const StoreContext = createContext<Store | null>(null);
const KEY = "pinjollegal-state-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Lazy initializer reads localStorage once during the first client render.
  const [state, setState] = useState<State>(() => {
    if (typeof window === "undefined") return initialState;
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...initialState, ...JSON.parse(raw) } : initialState;
    } catch {
      return initialState;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — state still works in memory
    }
  }, [state]);

  const verifikasiIdentitas = useCallback(
    (data: { idPengguna: string; email: string; noPonsel: string }) => {
      const cocok =
        data.idPengguna === penggunaAwal.idPengguna &&
        data.email.trim().toLowerCase() === penggunaAwal.email.toLowerCase() &&
        data.noPonsel === penggunaAwal.noPonsel;
      setState((s) => ({
        ...s,
        pengguna: {
          ...s.pengguna,
          ...(cocok
            ? { ...data, statusVerifikasi: "Terverifikasi" as const }
            : {}),
        },
      }));
      return cocok;
    },
    [],
  );

  const value: Store = {
    ...state,
    verifikasiIdentitas,
    simpanProfil: (profil) =>
      setState((s) => ({ ...s, profil, pengguna: { ...s.pengguna, profil } })),
    tambahVerifikasi: (h) =>
      setState((s) => ({ ...s, verifikasi: [h, ...s.verifikasi] })),
    tambahRekomendasi: (h) =>
      setState((s) => ({ ...s, rekomendasi: [h, ...s.rekomendasi] })),
    simpanPenyelenggara: (p) =>
      setState((s) => ({
        ...s,
        penyelenggara: s.penyelenggara.some(
          (x) => x.idPenyelenggara === p.idPenyelenggara,
        )
          ? s.penyelenggara.map((x) =>
              x.idPenyelenggara === p.idPenyelenggara ? p : x,
            )
          : [...s.penyelenggara, p],
      })),
    simpanProduk: (p) =>
      setState((s) => ({
        ...s,
        produk: s.produk.some((x) => x.idProduk === p.idProduk)
          ? s.produk.map((x) => (x.idProduk === p.idProduk ? p : x))
          : [...s.produk, p],
      })),
    perbaruiKriteria: (kriteria) => setState((s) => ({ ...s, kriteria })),
    nonaktifkan: (id) => {
      const ditemukan = state.penyelenggara.some(
        (p) => p.idPenyelenggara === id,
      );
      if (ditemukan)
        setState((s) => ({
          ...s,
          penyelenggara: s.penyelenggara.map((p) =>
            p.idPenyelenggara === id ? { ...p, statusLegal: "Ilegal" } : p,
          ),
        }));
      return ditemukan;
    },
    resetData: () => setState(initialState),
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export const buatId = (prefix: string) =>
  `${prefix}${Date.now().toString().slice(-6)}`;

export const tanggalHariIni = hariIni;
