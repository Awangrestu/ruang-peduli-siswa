-- ==========================================================
-- Skema Database: Ruang Peduli Siswa (SMKN 8 Malang)
-- ==========================================================

CREATE DATABASE IF NOT EXISTS `ruang_peduli_siswa`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `ruang_peduli_siswa`;

-- Hapus tabel jika sudah ada (urutan sesuai dependensi Foreign Key)
DROP TABLE IF EXISTS `audit_log`;
DROP TABLE IF EXISTS `pengajuan`;
DROP TABLE IF EXISTS `users`;

-- ----------------------------------------------------------
-- 1. Tabel users
-- ----------------------------------------------------------
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(100) NOT NULL,
  `kelas` VARCHAR(50) NULL,
  `username` VARCHAR(50) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('siswa', 'petugas_bk') NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- 2. Tabel pengajuan
-- ----------------------------------------------------------
CREATE TABLE `pengajuan` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `user_id` INT NOT NULL,
  `alamat` VARCHAR(255) NOT NULL,
  `status_tinggal` VARCHAR(50) NOT NULL,
  `kondisi_hunian` VARCHAR(50) NOT NULL,
  `kondisi_keluarga` VARCHAR(50) NOT NULL,
  `kendala` TEXT NULL,
  `foto` VARCHAR(255) NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'Belum Ditinjau',
  `pesan_siswa` TEXT NULL,
  `catatan_internal` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pengajuan_user_id` (`user_id`),
  CONSTRAINT `fk_pengajuan_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- 3. Tabel audit_log
-- ----------------------------------------------------------
CREATE TABLE `audit_log` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `pengajuan_id` INT NOT NULL,
  `petugas_id` INT NOT NULL,
  `status_baru` VARCHAR(50) NOT NULL,
  `pesan_siswa` TEXT NOT NULL,
  `catatan_internal` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_pengajuan_id` (`pengajuan_id`),
  KEY `idx_audit_petugas_id` (`petugas_id`),
  CONSTRAINT `fk_audit_pengajuan`
    FOREIGN KEY (`pengajuan_id`) REFERENCES `pengajuan` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_audit_petugas`
    FOREIGN KEY (`petugas_id`) REFERENCES `users` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- Data Dummy Awal (Password sudah di-hash dengan bcrypt)
-- ==========================================================

-- Akun Dummy:
-- budi_siswa / siswa123
-- siti_siswa / siswa123
-- ratna_bk   / petugas123
INSERT INTO `users` (`id`, `nama`, `kelas`, `username`, `password`, `role`) VALUES
(1, 'Budi Santoso', 'XI RPL 1', 'budi_siswa', '$2b$12$zEs0yq2WL13hxq5Ecjhh/OUTKadlZ21U92NKuSoBl6a/iLx79D3j6', 'siswa'),
(2, 'Siti Aminah', 'XI RPL 2', 'siti_siswa', '$2b$12$RKV31mWk4OQZPdnqgtzFH.vcpZP9AshKwm1/4WAx4xODUyXN5DUVG', 'siswa'),
(3, 'Ratna Dewi, S.Pd.', NULL, 'ratna_bk', '$2b$12$Db8.opYNfQGdzTl912lq5.1oPSBCdf9edvtVvMY83aBR9iSUT0QnK', 'petugas_bk');

-- Pengajuan Dummy
INSERT INTO `pengajuan` (`id`, `user_id`, `alamat`, `status_tinggal`, `kondisi_hunian`, `kondisi_keluarga`, `kendala`, `foto`, `status`, `pesan_siswa`, `catatan_internal`) VALUES
(1, 1, 'Jl. Soekarno Hatta No. 12, Malang', 'Bersama Orang Tua', 'Layak', 'Tinggal Dengan Orang Tua', 'Membutuhkan jadwal konsultasi belajar.', NULL, 'Dalam Pendampingan', 'Silakan menemui guru BK di ruang konseling pada hari Kamis pukul 09.00 WIB.', 'Siswa dijadwalkan sesi konseling individu tahap pertama.'),
(2, 2, 'Jl. Sulfat Agung No. 45, Malang', 'Kos / Kontrakan', 'Cukup Layak', 'Tinggal Dengan Wali', 'Kesulitan mengatur waktu belajar mandiri di kos.', NULL, 'Belum Ditinjau', NULL, NULL);

-- Audit Log Dummy
INSERT INTO `audit_log` (`id`, `pengajuan_id`, `petugas_id`, `status_baru`, `pesan_siswa`, `catatan_internal`) VALUES
(1, 1, 3, 'Dalam Pendampingan', 'Silakan menemui guru BK di ruang konseling pada hari Kamis pukul 09.00 WIB.', 'Siswa dijadwalkan sesi konseling individu tahap pertama.');
