// =========================================================================
// 1. LOGIKA HALAMAN LOGIN
// =========================================================================
const kartuLogin = document.getElementById("login");
const tombolToggleLogin = document.getElementById("masukBtn");
const areaInputLogin = document.getElementById("formLoginBox");

if (tombolToggleLogin && kartuLogin) {
  tombolToggleLogin.addEventListener("click", () => {
    kartuLogin.classList.toggle("h-[500px]");
    tombolToggleLogin.classList.toggle("bg-[#A3B18A]");
    tombolToggleLogin.classList.toggle("bg-[#84A98C]");

    if (areaInputLogin) {
      areaInputLogin.classList.toggle("opacity-0");
      areaInputLogin.classList.toggle("translate-y-5");
      areaInputLogin.classList.toggle("translate-y-0");
    }

    tombolToggleLogin.innerText =
      tombolToggleLogin.innerText === "Masuk Ke Akun Anda" ? "Kembali" : "Masuk Ke Akun Anda";
  });
}

// =========================================================================
// 2. LOGIKA HALAMAN DASBOR SISWA (TRANSISI GESER)
// =========================================================================
const panelFormSiswa = document.getElementById("formData");
const panelStatusSiswa = document.getElementById("divAwal");
const tombolIsiAwal = document.getElementById("klikForm");
const menuTabForm = document.getElementById("klikFormNav");
const menuTabStatus = document.getElementById("isiData");
const tombolEditPengajuan = document.getElementById("btnUbahData");
const tombolTutupForm = document.getElementById("btnBatalForm");

function ubahGayaTab(tabTerpilih, tabLainnya) {
  if (!tabTerpilih || !tabLainnya) return;
  tabTerpilih.classList.add("text-[#588157]", "border-[#588157]");
  tabTerpilih.classList.remove("text-[#6B705C]", "border-transparent");

  tabLainnya.classList.remove("text-[#588157]", "border-[#588157]");
  tabLainnya.classList.add("text-[#6B705C]", "border-transparent");
}

function animasiGeserPanel(panelKeluar, panelMasuk, sisiGeser, tabBaru, tabLama) {
  if (!panelMasuk || !panelKeluar || !panelMasuk.classList.contains("hidden")) return;

  const posisiKeluar = sisiGeser === "kiri" ? "-translate-x-16" : "translate-x-16";
  const posisiMasuk = sisiGeser === "kiri" ? "translate-x-16" : "-translate-x-16";

  ubahGayaTab(tabBaru, tabLama);

  panelKeluar.classList.remove("opacity-100", "translate-x-0");
  panelKeluar.classList.add("opacity-0", posisiKeluar);

  setTimeout(() => {
    panelKeluar.classList.add("hidden");
    panelKeluar.classList.remove(posisiKeluar);

    panelMasuk.classList.remove("hidden", "-translate-x-16", "translate-x-16");
    panelMasuk.classList.add("opacity-0", posisiMasuk);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        panelMasuk.classList.remove("opacity-0", posisiMasuk);
        panelMasuk.classList.add("opacity-100", "translate-x-0");
      });
    });
  }, 200);
}

[tombolIsiAwal, menuTabForm, tombolEditPengajuan].forEach((elemenKlik) => {
  if (elemenKlik) {
    elemenKlik.addEventListener("click", (ev) => {
      ev.preventDefault();
      animasiGeserPanel(panelStatusSiswa, panelFormSiswa, "kiri", menuTabForm, menuTabStatus);
    });
  }
});

[menuTabStatus, tombolTutupForm].forEach((elemenKlik) => {
  if (elemenKlik) {
    elemenKlik.addEventListener("click", (ev) => {
      ev.preventDefault();
      animasiGeserPanel(panelFormSiswa, panelStatusSiswa, "kanan", menuTabStatus, menuTabForm);
    });
  }
});

// =========================================================================
// 3. PREVIEW FOTO PENDUKUNG DI FORMULIR SISWA (BARU MAUPUN EDIT)
// =========================================================================
const inputFotoSiswa = document.getElementById("foto");
const wadahPreviewFoto = document.getElementById("previewFotoContainer");
const gambarPreviewFoto = document.getElementById("previewFotoImg");
const teksNamaFile = document.getElementById("namaFilePreview");
const tombolBatalFoto = document.getElementById("btnHapusFoto");

if (inputFotoSiswa && wadahPreviewFoto && gambarPreviewFoto) {
  inputFotoSiswa.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
      gambarPreviewFoto.src = URL.createObjectURL(file);
      if (teksNamaFile) teksNamaFile.textContent = file.name;

      wadahPreviewFoto.classList.remove("hidden");
      if (tombolBatalFoto) tombolBatalFoto.classList.remove("hidden");
    }
  });

  if (tombolBatalFoto) {
    tombolBatalFoto.addEventListener("click", () => {
      inputFotoSiswa.value = "";
      tombolBatalFoto.classList.add("hidden");

      const fotoLama = wadahPreviewFoto.getAttribute("data-foto-lama");
      if (fotoLama) {
        gambarPreviewFoto.src = fotoLama;
        if (teksNamaFile) teksNamaFile.textContent = fotoLama.replace("/uploads/", "");
      } else {
        gambarPreviewFoto.src = "";
        wadahPreviewFoto.classList.add("hidden");
      }
    });
  }
}

// =========================================================================
// 4. LOGIKA HALAMAN PORTAL PETUGAS BK
// =========================================================================
const linkMenuLaporan = document.getElementById("navDashboard");
const linkMenuDaftar = document.getElementById("navPengajuan");
const linkMenuLog = document.getElementById("navAudit");

const halamanLaporan = document.getElementById("secDashboard");
const halamanDaftar = document.getElementById("secPengajuan");
const halamanLog = document.getElementById("secAudit");

if (linkMenuLaporan && linkMenuDaftar && linkMenuLog) {
  const kumpulanSidebar = [
    { tautan: linkMenuLaporan, bagian: halamanLaporan },
    { tautan: linkMenuDaftar, bagian: halamanDaftar },
    { tautan: linkMenuLog, bagian: halamanLog },
  ];

  kumpulanSidebar.forEach((opsiMenu) => {
    opsiMenu.tautan.addEventListener("click", (ev) => {
      ev.preventDefault();
      kumpulanSidebar.forEach((elemenLain) => {
        elemenLain.bagian.classList.add("hidden");
        elemenLain.tautan.classList.remove("bg-[#FDFCF5]", "text-[#2C3531]", "shadow-sm");
        elemenLain.tautan.classList.add("text-[#5E5950]");
      });
      opsiMenu.bagian.classList.remove("hidden");
      opsiMenu.tautan.classList.add("bg-[#FDFCF5]", "text-[#2C3531]", "shadow-sm");
      opsiMenu.tautan.classList.remove("text-[#5E5950]");
    });
  });
}

// Progress bar rekap status tinggal di Dashboard BK
document.querySelectorAll(".progress-bar").forEach((bar) => {
  const lebar = bar.getAttribute("data-width") || 0;
  bar.style.width = `${lebar}%`;
});

// Isi tanggal otomatis untuk Kop Surat & Tanda Tangan Cetak Laporan
const tanggalHariIni = new Date().toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const elTanggalCetak = document.getElementById("tanggalCetakLaporan");
const elTanggalTtd = document.getElementById("tanggalTtdLaporan");
if (elTanggalCetak) elTanggalCetak.innerText = tanggalHariIni;
if (elTanggalTtd) elTanggalTtd.innerText = tanggalHariIni;

// Export Laporan ke Microsoft Excel (.xlsx)
const btnExportExcel = document.getElementById("btnExportExcel");
if (btnExportExcel) {
  btnExportExcel.addEventListener("click", () => {
    const elDataLaporan = document.getElementById("dataLaporanJson");
    const elDataStats = document.getElementById("dataStatsJson");
    if (!elDataLaporan || typeof XLSX === "undefined") return;

    const daftarPengajuan = JSON.parse(elDataLaporan.textContent || "[]");
    const infoStats = elDataStats ? JSON.parse(elDataStats.textContent || "{}") : {};

    // Sheet 1: Data Lengkap Pengajuan Siswa
    const barisSiswa = daftarPengajuan.map((item, idx) => ({
      "No": idx + 1,
      "Nama Siswa": item.nama || "-",
      "Kelas": item.kelas || "-",
      "Alamat Tempat Tinggal": item.alamat || "-",
      "Status Tinggal": item.status_tinggal || "-",
      "Kondisi Hunian": item.kondisi_hunian || "-",
      "Kondisi Keluarga": item.kondisi_keluarga || "-",
      "Kendala Siswa": item.kendala || "Tidak ada catatan kendala",
      "Status Penanganan": item.status || "-",
      "Pesan Arahan BK": item.pesan_siswa || "-",
      "Catatan Internal BK": item.catatan_internal || "-",
    }));

    const wb = XLSX.utils.book_new();
    const wsSiswa = XLSX.utils.json_to_sheet(
      barisSiswa.length > 0 ? barisSiswa : [{ Info: "Belum ada data pengajuan siswa" }]
    );
    wsSiswa["!cols"] = [
      { wch: 5 },
      { wch: 24 },
      { wch: 12 },
      { wch: 32 },
      { wch: 20 },
      { wch: 18 },
      { wch: 24 },
      { wch: 35 },
      { wch: 20 },
      { wch: 35 },
      { wch: 30 },
    ];
    XLSX.utils.book_append_sheet(wb, wsSiswa, "Data Pengajuan Siswa");

    // Sheet 2: Ringkasan Statistik BK
    if (infoStats.stats) {
      const s = infoStats.stats;
      const barisRekap = [
        { Kategori: "Total Pengajuan Masuk", Jumlah: s.total },
        { Kategori: "Belum Ditinjau", Jumlah: s.belum },
        { Kategori: "Dalam Pendampingan", Jumlah: s.proses },
        { Kategori: "Selesai Ditangani", Jumlah: s.selesai },
        { Kategori: "", Jumlah: "" },
        { Kategori: "Tinggal Bersama Orang Tua", Jumlah: s.ortu },
        { Kategori: "Tinggal di Kos / Kontrak", Jumlah: s.kos },
        { Kategori: "Tinggal Bersama Wali / Keluarga", Jumlah: s.wali },
      ];
      const wsRekap = XLSX.utils.json_to_sheet(barisRekap);
      wsRekap["!cols"] = [{ wch: 34 }, { wch: 14 }];
      XLSX.utils.book_append_sheet(wb, wsRekap, "Ringkasan Statistik");
    }

    const tglFile = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `Laporan_BK_SMKN8_${tglFile}.xlsx`);
  });
}

// Pencarian, Filter Status & Pagination (Maksimal 5 Data per Halaman)
const kolomPencarian = document.getElementById("cariSiswa");
const pilihanStatus = document.getElementById("filterStatus");
const semuaBoxSiswa = Array.from(document.querySelectorAll(".item-pengajuan"));
const wadahPagination = document.getElementById("paginationContainer");
const infoPagination = document.getElementById("paginationInfo");
const tombolPagination = document.getElementById("paginationButtons");
const pesanKosongFilter = document.getElementById("kosongFilter");

const BATAS_PER_HALAMAN = 5;
let halamanAktif = 1;

function perbaruiDaftarSiswa() {
  if (semuaBoxSiswa.length === 0) return;

  const teksCari = kolomPencarian ? kolomPencarian.value.toLowerCase().trim() : "";
  const nilaiStatus = pilihanStatus ? pilihanStatus.value : "semua";

  const boxCocok = semuaBoxSiswa.filter((boxSiswa) => {
    const infoSiswa = boxSiswa.getAttribute("data-nama") || "";
    const statusSaatIni = boxSiswa.getAttribute("data-status") || "";

    const sesuaiTeks = infoSiswa.includes(teksCari);
    const sesuaiStatus = nilaiStatus === "semua" || statusSaatIni === nilaiStatus;
    return sesuaiTeks && sesuaiStatus;
  });

  semuaBoxSiswa.forEach((boxSiswa) => boxSiswa.classList.add("hidden"));

  if (boxCocok.length === 0) {
    if (pesanKosongFilter) pesanKosongFilter.classList.remove("hidden");
    if (wadahPagination) wadahPagination.classList.add("hidden");
    return;
  } else if (pesanKosongFilter) {
    pesanKosongFilter.classList.add("hidden");
  }

  const totalHalaman = Math.ceil(boxCocok.length / BATAS_PER_HALAMAN);
  if (halamanAktif > totalHalaman) halamanAktif = totalHalaman;
  if (halamanAktif < 1) halamanAktif = 1;

  const indeksAwal = (halamanAktif - 1) * BATAS_PER_HALAMAN;
  const indeksAkhir = indeksAwal + BATAS_PER_HALAMAN;

  boxCocok.slice(indeksAwal, indeksAkhir).forEach((boxSiswa) => {
    boxSiswa.classList.remove("hidden");
  });

  if (wadahPagination && infoPagination && tombolPagination) {
    wadahPagination.classList.remove("hidden");
    const tampilSampai = Math.min(indeksAkhir, boxCocok.length);
    infoPagination.innerText = `Menampilkan ${indeksAwal + 1}–${tampilSampai} dari ${boxCocok.length} pengajuan`;

    tombolPagination.innerHTML = "";

    const btnPrev = document.createElement("button");
    btnPrev.type = "button";
    btnPrev.innerText = "← Sebelumnya";
    btnPrev.disabled = halamanAktif === 1;
    btnPrev.className = `px-3 py-1.5 rounded-lg border font-semibold transition ${
      halamanAktif === 1
        ? "border-[#CBC0AC]/50 text-[#6B705C]/50 cursor-not-allowed"
        : "border-[#CBC0AC] bg-white text-[#2C3531] hover:bg-[#E6E9DF] cursor-pointer"
    }`;
    btnPrev.addEventListener("click", () => {
      if (halamanAktif > 1) {
        halamanAktif--;
        perbaruiDaftarSiswa();
      }
    });
    tombolPagination.appendChild(btnPrev);

    for (let i = 1; i <= totalHalaman; i++) {
      const btnNomor = document.createElement("button");
      btnNomor.type = "button";
      btnNomor.innerText = i;
      const sedangAktif = i === halamanAktif;
      btnNomor.className = `w-8 h-8 rounded-lg font-bold transition cursor-pointer ${
        sedangAktif
          ? "bg-[#588157] text-white shadow-sm"
          : "border border-[#CBC0AC] bg-white text-[#2C3531] hover:bg-[#E6E9DF]"
      }`;
      btnNomor.addEventListener("click", () => {
        halamanAktif = i;
        perbaruiDaftarSiswa();
      });
      tombolPagination.appendChild(btnNomor);
    }

    const btnNext = document.createElement("button");
    btnNext.type = "button";
    btnNext.innerText = "Berikutnya →";
    btnNext.disabled = halamanAktif === totalHalaman;
    btnNext.className = `px-3 py-1.5 rounded-lg border font-semibold transition ${
      halamanAktif === totalHalaman
        ? "border-[#CBC0AC]/50 text-[#6B705C]/50 cursor-not-allowed"
        : "border-[#CBC0AC] bg-white text-[#2C3531] hover:bg-[#E6E9DF] cursor-pointer"
    }`;
    btnNext.addEventListener("click", () => {
      if (halamanAktif < totalHalaman) {
        halamanAktif++;
        perbaruiDaftarSiswa();
      }
    });
    tombolPagination.appendChild(btnNext);
  }
}

if (kolomPencarian) {
  kolomPencarian.addEventListener("input", () => {
    halamanAktif = 1;
    perbaruiDaftarSiswa();
  });
}

if (pilihanStatus) {
  pilihanStatus.addEventListener("change", () => {
    halamanAktif = 1;
    perbaruiDaftarSiswa();
  });
}

perbaruiDaftarSiswa();

// Dialog Modal Tindak Lanjut Petugas
const dialogResponBk = document.getElementById("modalTindakLanjut");
const ikonSilangModal = document.getElementById("btnTutupModal");
const tombolBatalDialog = document.getElementById("btnBatalModal");

document.querySelectorAll(".btn-tinjau").forEach((tombolAksi) => {
  tombolAksi.addEventListener("click", () => {
    document.getElementById("inputPengajuanId").value = tombolAksi.getAttribute("data-id");
    document.getElementById("modalNamaSiswa").innerText = tombolAksi.getAttribute("data-siswa");
    document.getElementById("inputStatusBk").value = tombolAksi.getAttribute("data-status");
    document.getElementById("inputPesanSiswa").value = tombolAksi.getAttribute("data-pesan");
    document.getElementById("inputCatatanInternal").value = tombolAksi.getAttribute("data-internal");
    dialogResponBk.classList.remove("hidden");
  });
});

[ikonSilangModal, tombolBatalDialog].forEach((tombolAksi) => {
  if (tombolAksi) {
    tombolAksi.addEventListener("click", () => dialogResponBk.classList.add("hidden"));
  }
});

// Dialog Modal Preview Foto Lampiran (Portal Petugas BK)
const modalPreviewFoto = document.getElementById("modalPreviewFoto");
const modalPreviewImg = document.getElementById("modalPreviewImg");
const modalPreviewInfo = document.getElementById("modalPreviewInfo");
const btnTutupPreviewFoto = document.getElementById("btnTutupPreviewFoto");

document.querySelectorAll(".btn-lihat-foto").forEach((tombolFoto) => {
  tombolFoto.addEventListener("click", () => {
    if (!modalPreviewFoto || !modalPreviewImg) return;
    modalPreviewImg.src = tombolFoto.getAttribute("data-foto");
    const namaSiswa = tombolFoto.getAttribute("data-siswa") || "";
    const namaFile = tombolFoto.getAttribute("data-namafile") || "";
    if (modalPreviewInfo) {
      modalPreviewInfo.innerText = `${namaSiswa} • ${namaFile}`;
    }
    modalPreviewFoto.classList.remove("hidden");
  });
});

function tutupModalPreviewFoto() {
  if (modalPreviewFoto) {
    modalPreviewFoto.classList.add("hidden");
    if (modalPreviewImg) modalPreviewImg.src = "";
  }
}

if (btnTutupPreviewFoto) {
  btnTutupPreviewFoto.addEventListener("click", tutupModalPreviewFoto);
}

if (modalPreviewFoto) {
  modalPreviewFoto.addEventListener("click", (ev) => {
    if (ev.target === modalPreviewFoto) tutupModalPreviewFoto();
  });
}

document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape" && modalPreviewFoto && !modalPreviewFoto.classList.contains("hidden")) {
    tutupModalPreviewFoto();
  }
});