const multer = require("multer");
const path = require("path");

// Middleware Upload Foto Kondisi Siswa
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/uploads/"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `kondisi-${req.session.user.id}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, 
});

// Middleware Cek Sesi Login
function wajibLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}

// Middleware Pembatasan Role (siswa / petugas_bk)
function hanyaRole(roleDiizinkan) {
  return (req, res, next) => {
    if (!req.session.user || req.session.user.role !== roleDiizinkan) {
      return res.redirect("/login");
    }
    next();
  };
}

module.exports = { wajibLogin, hanyaRole, upload };