-- Skema MySQL/MariaDB untuk PinjolLegal (Sistem Rekomendasi Pinjaman Online Legal).
-- Jalankan lewat `npm run db:schema` (membuat database sesuai DB_NAME di .env.local),
-- atau manual: mysql --skip-ssl -u <user> -p deteksi_pinjol < db/schema.sql

CREATE TABLE IF NOT EXISTS pengguna (
  id_pengguna        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama               VARCHAR(80)  NOT NULL,
  email              VARCHAR(120) NOT NULL,
  no_ponsel          VARCHAR(20)  NOT NULL,
  password_hash      VARCHAR(100) NOT NULL,
  status_verifikasi  ENUM('Belum Terverifikasi','Terverifikasi') NOT NULL DEFAULT 'Belum Terverifikasi',
  peran              ENUM('Pengguna','Penyelenggara','OJK') NOT NULL DEFAULT 'Pengguna',
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_pengguna),
  UNIQUE KEY uq_pengguna_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sesi (
  id_sesi     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_pengguna BIGINT UNSIGNED NOT NULL,
  token_hash  CHAR(64) NOT NULL,
  expires_at  DATETIME NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_sesi),
  UNIQUE KEY uq_sesi_token (token_hash),
  KEY idx_sesi_pengguna (id_pengguna),
  CONSTRAINT fk_sesi_pengguna FOREIGN KEY (id_pengguna)
    REFERENCES pengguna (id_pengguna) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS profil_pinjaman (
  id_profil       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_pengguna     BIGINT UNSIGNED NOT NULL,
  penghasilan     BIGINT UNSIGNED NOT NULL,
  pengeluaran     BIGINT UNSIGNED NOT NULL,
  jumlah_pinjaman BIGINT UNSIGNED NOT NULL,
  tenor           INT UNSIGNED NOT NULL,
  profil_risiko   ENUM('Rendah','Sedang','Tinggi') NOT NULL,
  updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_profil),
  UNIQUE KEY uq_profil_pengguna (id_pengguna),
  CONSTRAINT fk_profil_pengguna FOREIGN KEY (id_pengguna)
    REFERENCES pengguna (id_pengguna) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS penyelenggara (
  id_penyelenggara BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama             VARCHAR(120) NOT NULL,
  nama_aplikasi    VARCHAR(80)  NOT NULL,
  nomor_izin       VARCHAR(60)  NOT NULL,
  status_legal     ENUM('Legal','Ilegal','Menunggu Verifikasi') NOT NULL DEFAULT 'Menunggu Verifikasi',
  id_pemilik       BIGINT UNSIGNED NULL,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_penyelenggara),
  UNIQUE KEY uq_penyelenggara_izin (nomor_izin),
  KEY idx_penyelenggara_pemilik (id_pemilik),
  CONSTRAINT fk_penyelenggara_pemilik FOREIGN KEY (id_pemilik)
    REFERENCES pengguna (id_pengguna) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=10001;

CREATE TABLE IF NOT EXISTS produk_pinjaman (
  id_produk        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_penyelenggara BIGINT UNSIGNED NOT NULL,
  nama_produk      VARCHAR(120) NOT NULL,
  bunga            DECIMAL(5,2) NOT NULL,
  biaya            BIGINT UNSIGNED NOT NULL,
  tenor_maks       INT UNSIGNED NOT NULL,
  plafon           BIGINT UNSIGNED NOT NULL,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_produk),
  KEY idx_produk_penyelenggara (id_penyelenggara),
  CONSTRAINT fk_produk_penyelenggara FOREIGN KEY (id_penyelenggara)
    REFERENCES penyelenggara (id_penyelenggara) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20001;

CREATE TABLE IF NOT EXISTS kriteria (
  id_kriteria BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama        VARCHAR(60) NOT NULL,
  bobot       DECIMAL(5,2) NOT NULL,
  arah        ENUM('cost','benefit') NOT NULL,
  PRIMARY KEY (id_kriteria),
  UNIQUE KEY uq_kriteria_nama (nama)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS izin_diperbolehkan (
  id_izin   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama_izin VARCHAR(60) NOT NULL,
  PRIMARY KEY (id_izin),
  UNIQUE KEY uq_izin_nama (nama_izin)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS materi_edukasi (
  id_materi BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  topik     VARCHAR(80)  NOT NULL,
  ringkasan VARCHAR(255) NOT NULL,
  isi       JSON NOT NULL,
  ikon      VARCHAR(40) NOT NULL,
  PRIMARY KEY (id_materi)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS riwayat_sistem (
  id_riwayat  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_pengguna BIGINT UNSIGNED NOT NULL,
  jenis       ENUM('Verifikasi','Rekomendasi') NOT NULL,
  tanggal     DATE NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_riwayat),
  KEY idx_riwayat_pengguna (id_pengguna, jenis, tanggal),
  CONSTRAINT fk_riwayat_pengguna FOREIGN KEY (id_pengguna)
    REFERENCES pengguna (id_pengguna) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS hasil_verifikasi (
  id_riwayat         BIGINT UNSIGNED NOT NULL,
  nama_aplikasi      VARCHAR(120) NOT NULL,
  status_legal       ENUM('Legal','Ilegal','Tidak Terdaftar','Menunggu Verifikasi') NOT NULL,
  izin_mencurigakan  JSON NOT NULL,
  peringatan         TEXT NOT NULL,
  id_penyelenggara   BIGINT UNSIGNED NULL,
  PRIMARY KEY (id_riwayat),
  CONSTRAINT fk_verifikasi_riwayat FOREIGN KEY (id_riwayat)
    REFERENCES riwayat_sistem (id_riwayat) ON DELETE CASCADE,
  CONSTRAINT fk_verifikasi_penyelenggara FOREIGN KEY (id_penyelenggara)
    REFERENCES penyelenggara (id_penyelenggara) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS hasil_rekomendasi (
  id_riwayat      BIGINT UNSIGNED NOT NULL,
  jumlah_pinjaman BIGINT UNSIGNED NOT NULL,
  tenor           INT UNSIGNED NOT NULL,
  profil_risiko   ENUM('Rendah','Sedang','Tinggi') NOT NULL,
  PRIMARY KEY (id_riwayat),
  CONSTRAINT fk_rekomendasi_riwayat FOREIGN KEY (id_riwayat)
    REFERENCES riwayat_sistem (id_riwayat) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS hasil_rekomendasi_item (
  id_item     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_riwayat  BIGINT UNSIGNED NOT NULL,
  id_produk   BIGINT UNSIGNED NOT NULL,
  peringkat   INT UNSIGNED NOT NULL,
  nilai_akhir DECIMAL(6,2) NOT NULL,
  alasan      TEXT NOT NULL,
  cocok       TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (id_item),
  KEY idx_item_riwayat (id_riwayat),
  CONSTRAINT fk_item_riwayat FOREIGN KEY (id_riwayat)
    REFERENCES hasil_rekomendasi (id_riwayat) ON DELETE CASCADE,
  CONSTRAINT fk_item_produk FOREIGN KEY (id_produk)
    REFERENCES produk_pinjaman (id_produk) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS laporan (
  id_laporan    BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_pengguna   BIGINT UNSIGNED NOT NULL,
  periode_awal  DATE NULL,
  periode_akhir DATE NULL,
  filter        ENUM('Verifikasi','Rekomendasi','Semua') NOT NULL,
  format        ENUM('PDF','Excel') NOT NULL,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_laporan),
  CONSTRAINT fk_laporan_pengguna FOREIGN KEY (id_pengguna)
    REFERENCES pengguna (id_pengguna) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_log (
  id_audit   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_aktor   BIGINT UNSIGNED NULL,
  aksi       VARCHAR(60) NOT NULL,
  entitas    VARCHAR(60) NOT NULL,
  id_entitas VARCHAR(60) NULL,
  detail     JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_audit),
  KEY idx_audit_waktu (created_at),
  CONSTRAINT fk_audit_aktor FOREIGN KEY (id_aktor)
    REFERENCES pengguna (id_pengguna) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Migrasi idempoten untuk basis data lama: status "Menunggu Verifikasi"
-- memisahkan penyelenggara baru yang belum disetujui OJK dari izin yang dicabut.
ALTER TABLE penyelenggara
  MODIFY status_legal ENUM('Legal','Ilegal','Menunggu Verifikasi')
    NOT NULL DEFAULT 'Menunggu Verifikasi';

ALTER TABLE hasil_verifikasi
  MODIFY status_legal ENUM('Legal','Ilegal','Tidak Terdaftar','Menunggu Verifikasi')
    NOT NULL;
