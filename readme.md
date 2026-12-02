# Ruang Peduli Siswa — SMKN 8 Malang

Aplikasi web pendataan kondisi dan dukungan siswa SMKN 8 Malang berbasis **Node.js, Express, EJS, dan MySQL**.

## Daftar Fitur

**Siswa:**
* Login, registrasi akun baru, dan logout berbasis sesi.
* Mengisi dan memperbarui formulir kondisi tempat tinggal, keluarga, kendala, serta unggah foto pendukung.
* Melihat status pengajuan dan pesan arahan dari petugas BK (tanpa menampilkan catatan internal).

**Petugas BK:**
* Melihat daftar, mencari, dan memfilter pengajuan siswa.
* Mengubah status pendampingan, mengirim pesan ke siswa, dan mencatat catatan internal rahasia.
* Melihat dashboard statistik anonim, rekap laporan, dan riwayat audit log.

## Cara Menjalankan

1. **Siapkan Database:** Nyalakan Apache & MySQL di Laragon, buat database `ruang_peduli_siswa`, lalu.
2. **Instal Dependensi:** Buka terminal di folder proyek dan jalankan:
   ```bash
   npm start