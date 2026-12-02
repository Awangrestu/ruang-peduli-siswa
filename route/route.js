const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const { wajibLogin, hanyaRole, upload } = require('../middleware/middleware');
const { db, getUserByUsername } = require('../database/dbConfig');

// RUTE LOGIN & LOGOUT
router.get("/", (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  return req.session.user.role === "petugas_bk"
    ? res.redirect("/petugas")
    : res.redirect("/siswa");
});

router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.render("login", { error: "Username atau password tidak sesuai!" });
    }

    req.session.user = {
      id: user.id,
      nama: user.nama,
      kelas: user.kelas,
      username: user.username,
      role: user.role,
    };

    return user.role === "petugas_bk"
      ? res.redirect("/petugas")
      : res.redirect("/siswa");
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan pada server.");
  }
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

// RUTE SISWA
router.get("/siswa", wajibLogin, hanyaRole("siswa"), async (req, res) => {
  try {
    const [rowsPengajuan] = await db.query(
      "SELECT * FROM pengajuan WHERE user_id = ? ORDER BY id DESC LIMIT 1",
      [req.session.user.id]
    );
    const pengajuan = rowsPengajuan[0] || null;

    let catatan = null;
    if (pengajuan) {
      const [rowsCatatan] = await db.query(
        "SELECT * FROM catatan_bk WHERE pengajuan_id = ? ORDER BY id DESC LIMIT 1",
        [pengajuan.id]
      );
      catatan = rowsCatatan[0] || null;
    }

    res.render("siswa", { user: req.session.user, pengajuan, catatan });
  } catch (err) {
    console.error(err);
    res.status(500).send("Gagal memuat data siswa.");
  }
});

router.post("/siswa/pengajuan", wajibLogin, hanyaRole("siswa"), upload.single("foto"), async (req, res) => {
  const { alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala } = req.body;
  const userId = req.session.user.id;
  const fotoBaru = req.file ? req.file.filename : null;

  try {
    const [existing] = await db.query("SELECT * FROM pengajuan WHERE user_id = ? LIMIT 1", [userId]);

    if (existing.length > 0) {
      const fotoFinal = fotoBaru || existing[0].foto;
      await db.query(
        `UPDATE pengajuan 
        SET alamat = ?, status_tinggal = ?, kondisi_hunian = ?, kondisi_keluarga = ?, kendala = ?, foto = ? 
        WHERE id = ?`,
        [alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, fotoFinal, existing[0].id]
      );
    } else {
      await db.query(
        `INSERT INTO pengajuan (user_id, alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, foto) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, fotoBaru]
      );
    }

    res.redirect("/siswa");
  } catch (err) {
    console.error(err);
    res.status(500).send("Gagal menyimpan data pengajuan.");
  }
});

// RUTE PETUGAS BK
router.get("/petugas", wajibLogin, hanyaRole("petugas_bk"), async (req, res) => {
  try {
    const [daftarPengajuan] = await db.query(`
      SELECT 
        p.*, 
        u.nama, 
        u.kelas,
        (SELECT c.pesan_siswa FROM catatan_bk c WHERE c.pengajuan_id = p.id ORDER BY c.id DESC LIMIT 1) AS pesan_siswa,
        (SELECT c.catatan_internal FROM catatan_bk c WHERE c.pengajuan_id = p.id ORDER BY c.id DESC LIMIT 1) AS catatan_internal
        FROM pengajuan p
        JOIN users u ON p.user_id = u.id
        ORDER BY p.updated_at DESC
    `);

    const [auditLog] = await db.query(`
      SELECT 
        c.*, 
        petugas.nama AS nama_petugas, 
        siswa.nama AS nama_siswa, 
        siswa.kelas AS kelas_siswa
        FROM catatan_bk c
        JOIN users petugas ON c.petugas_id = petugas.id
        JOIN pengajuan p ON c.pengajuan_id = p.id
        JOIN users siswa ON p.user_id = siswa.id
        ORDER BY c.created_at DESC
    `);

    const stats = {
      total: daftarPengajuan.length,
      belum: daftarPengajuan.filter((d) => d.status === "Belum Ditinjau").length,
      proses: daftarPengajuan.filter((d) =>
        ["Perlu Komunikasi", "Dirujuk ke BK", "Dalam Pendampingan"].includes(d.status)
      ).length,
      selesai: daftarPengajuan.filter((d) => d.status === "Selesai").length,
      ortu: daftarPengajuan.filter((d) => d.status_tinggal === "Bersama Orang Tua").length,
      kos: daftarPengajuan.filter((d) => d.status_tinggal === "Kos").length,
      wali: daftarPengajuan.filter((d) => d.status_tinggal === "Wali / Keluarga").length,
    };

    res.render("petugas", { user: req.session.user, daftarPengajuan, auditLog, stats });
  } catch (err) {
    console.error(err);
    res.status(500).send("Gagal memuat portal petugas.");
  }
});

router.post("/petugas/tindak-lanjut", wajibLogin, hanyaRole("petugas_bk"), async (req, res) => {
  const { pengajuan_id, status, pesan_siswa, catatan_internal } = req.body;
  const petugasId = req.session.user.id;

  try {
    await db.query("UPDATE pengajuan SET status = ? WHERE id = ?", [status, pengajuan_id]);
    await db.query(
      `INSERT INTO catatan_bk (pengajuan_id, petugas_id, status_baru, pesan_siswa, catatan_internal) 
      VALUES (?, ?, ?, ?, ?)`,
      [pengajuan_id, petugasId, status, pesan_siswa, catatan_internal]
    );

    res.redirect("/petugas");
  } catch (err) {
    console.error(err);
    res.status(500).send("Gagal menyimpan tindak lanjut.");
  }
});

// RUTE REGISTER
router.get("/register", (req, res) => {
  res.render("register", { error: null });
});

router.post("/register", async (req, res) => {
  const { nama, kelas, username, password, konfirmasi_password } = req.body;

  try {
    // 1. Validasi kecocokan password 
    if (password !== konfirmasi_password) {
      return res.render("register", { error: "Konfirmasi password tidak cocok!" });
    }

    // 2. Cek apakah username sudah terdaftar di MySQL
    const userSudahAda = await getUserByUsername(username);
    if (userSudahAda) {
      return res.render("register", { error: "Username sudah dipakai, silakan pilih username lain." });
    }

    // 3. Enkripsi password & simpan ke tabel users sebagai role 'siswa'
    const hashPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      "INSERT INTO users (nama, kelas, username, password, role) VALUES (?, ?, ?, ?, 'siswa')",
      [nama, kelas, username, hashPassword]
    );

    // 4. Langsung buat sesi login otomatis untuk user yang baru mendaftar
    req.session.user = {
      id: result.insertId,
      nama: nama,
      kelas: kelas,
      username: username,
      role: "siswa",
    };

    // 5. Langsung arahkan ke halaman dasbor siswa
    return res.redirect("/siswa");
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat mendaftarkan akun.");
  }
});
module.exports = router;

