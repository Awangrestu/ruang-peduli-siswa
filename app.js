const express = require("express");
const session = require("express-session");
const bcrypt = require("bcrypt");
const path = require("path");
const fs = require("fs");
const {db} = require("./database/dbConfig"); 
const routes = require('./route/route');

const app = express();

// Pastikan folder upload tersedia otomatis
fs.mkdirSync(path.join(__dirname, "public/uploads"), { recursive: true });

// Pengaturan View & Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "ruang-peduli-siswa-smkn8-malang",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 3 },
  })
);

// Pasang semua rute
app.use("/", routes);

// Buat akun default otomatis jika tabel users masih kosong
async function siapkanAkunDefault() {;
  try {
    const [rows] = await db.query("SELECT COUNT(*) AS jumlah FROM users");
    if (rows[0].jumlah === 0) {
      const hashSiswa = await bcrypt.hash("siswa123", 10);
      const hashPetugas = await bcrypt.hash("admin123", 10);

      await db.query(
        `INSERT INTO users (nama, kelas, username, password, role) VALUES 
        (?, ?, ?, ?, ?),
        (?, ?, ?, ?, ?)`,
        [
          "Budi Santoso", "XI RPL 1", "siswa1", hashSiswa, "siswa",
          "Bu Ratna BK", "-", "adminbk", hashPetugas, "petugas_bk",
        ]
      );
      console.log("Akun default otomatis ditambahkan.");
    }

  } catch (err) {
    console.error("Gagal terhubung ke MySQL:", err.message);
  }
}
app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000/login");
});

siapkanAkunDefault();