/* =========================================
   SIMLHP - INSPEKTORAT KABUPATEN DELI SERDANG
   Penyimpanan data menggunakan localStorage
========================================= */

const USER_KEY = "simlhp_user";
const DATA_KEY = "simlhp_data";

const modules = {
  pemeriksaan: {
    title: "Data Pemeriksaan",
    fields: [
      ["nomor", "Nomor Pemeriksaan", "text"],
      ["nama", "Nama Pemeriksaan", "text"],
      ["opd", "Nama OPD", "text"],
      ["tahun", "Tahun", "number"],
      ["tanggal", "Tanggal Pemeriksaan", "date"],
      ["status", "Status", "select", ["Direncanakan", "Berlangsung", "Selesai"]]
    ],
    columns: ["nomor", "nama", "opd", "tahun", "tanggal", "status"]
  },
  lhp: {
    title: "Data LHP",
    fields: [
      ["nomor", "Nomor LHP", "text"],
      ["judul", "Judul LHP", "text"],
      ["opd", "Nama OPD", "text"],
      ["tanggal", "Tanggal LHP", "date"],
      ["tahun", "Tahun", "number"],
      ["keterangan", "Keterangan", "textarea"]
    ],
    columns: ["nomor", "judul", "opd", "tanggal", "tahun", "keterangan"]
  },
  temuan: {
    title: "Data Temuan",
    fields: [
      ["nomor", "Nomor Temuan", "text"],
      ["judul", "Uraian Temuan", "text"],
      ["opd", "Nama OPD", "text"],
      ["nilai", "Nilai Temuan (Rp)", "number"],
      ["tahun", "Tahun", "number"],
      ["keterangan", "Keterangan", "textarea"]
    ],
    columns: ["nomor", "judul", "opd", "nilai", "tahun", "keterangan"]
  },
  rekomendasi: {
    title: "Rekomendasi",
    fields: [
      ["nomor", "Nomor Rekomendasi", "text"],
      ["uraian", "Uraian Rekomendasi", "textarea"],
      ["opd", "Nama OPD", "text"],
      ["tanggal", "Tanggal Rekomendasi", "date"],
      ["status", "Status", "select", ["Belum Ditindaklanjuti", "Dalam Proses", "Selesai"]]
    ],
    columns: ["nomor", "uraian", "opd", "tanggal", "status"]
  },
  tindaklanjut: {
    title: "Data Tindak Lanjut",
    fields: [
      ["nomor", "Nomor Tindak Lanjut", "text"],
      ["opd", "Nama OPD", "text"],
      ["rekomendasi", "Rekomendasi", "textarea"],
      ["uraian", "Uraian Tindak Lanjut", "textarea"],
      ["tanggal", "Tanggal Tindak Lanjut", "date"],
      ["status", "Status", "select", ["Belum Selesai", "Dalam Proses", "Selesai"]]
    ],
    columns: ["nomor", "opd", "rekomendasi", "uraian", "tanggal", "status"]
  },
  opd: {
    title: "Data OPD",
    fields: [
      ["kode", "Kode OPD", "text"],
      ["nama", "Nama OPD", "text"],
      ["pimpinan", "Nama Pimpinan", "text"],
      ["alamat", "Alamat", "textarea"],
      ["telepon", "Nomor Telepon", "text"]
    ],
    columns: ["kode", "nama", "pimpinan", "alamat", "telepon"]
  }
};

const demoData = {
  pemeriksaan: [
    { nomor: "001/PK/2026", nama: "Pemeriksaan Reguler (Contoh)", opd: "Dinas Pendidikan (Contoh)", tahun: "2026", tanggal: "2026-01-15", status: "Selesai" },
    { nomor: "002/PK/2026", nama: "Pemeriksaan Khusus (Contoh)", opd: "Dinas Kesehatan (Contoh)", tahun: "2026", tanggal: "2026-02-10", status: "Berlangsung" }
  ],
  lhp: [
    { nomor: "001/LHP/2026", judul: "Laporan Hasil Pemeriksaan (Contoh)", opd: "Dinas Pendidikan (Contoh)", tanggal: "2026-01-30", tahun: "2026", keterangan: "Data simulasi" }
  ],
  temuan: [
    { nomor: "001/TM/2026", judul: "Temuan Administrasi (Contoh)", opd: "Dinas Pendidikan (Contoh)", nilai: "0", tahun: "2026", keterangan: "Data simulasi" }
  ],
  rekomendasi: [
    { nomor: "001/RK/2026", uraian: "Melengkapi dokumen pendukung (Contoh)", opd: "Dinas Pendidikan (Contoh)", tanggal: "2026-02-01", status: "Dalam Proses" }
  ],
  tindaklanjut: [
    { nomor: "001/TL/2026", opd: "Dinas Pendidikan (Contoh)", rekomendasi: "Melengkapi dokumen (Contoh)", uraian: "Menunggu proses (Contoh)", tanggal: "2026-02-05", status: "Dalam Proses" }
  ],
  opd: [
    { kode: "OPD-001", nama: "Dinas Pendidikan (Contoh)", pimpinan: "Nama Pimpinan Contoh", alamat: "Deli Serdang", telepon: "-" },
    { kode: "OPD-002", nama: "Dinas Kesehatan (Contoh)", pimpinan: "Nama Pimpinan Contoh", alamat: "Deli Serdang", telepon: "-" }
  ]
};

let currentPage = "dashboard";
let editingIndex = null;
let activeModule = null;

function getData() {
  try {
    const saved = localStorage.getItem(DATA_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.error("Data penyimpanan tidak dapat dibaca:", error);
  }

  localStorage.setItem(DATA_KEY, JSON.stringify(demoData));
  return JSON.parse(JSON.stringify(demoData));
}

function saveData(data) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  })[char]);
}

function showLogin() {
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("app").classList.add("hidden");
}

function showApp() {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  showPage("dashboard");
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const error = document.getElementById("loginError");

  if (username === "admin" && password === "admin123") {
    localStorage.setItem(USER_KEY, "admin");
    error.textContent = "";
    showApp();
  } else {
    error.textContent = "Username atau password salah. Silakan coba lagi.";
  }
});

document.getElementById("logoutBtn").addEventListener("click", function() {
  if (confirm("Apakah kamu yakin ingin keluar?")) {
    localStorage.removeItem(USER_KEY);
    document.getElementById("sidebar").classList.remove("open");
    showLogin();
  }
});

document.getElementById("menuToggle").addEventListener("click", function() {
  document.getElementById("sidebar").classList.toggle("open");
});

document.getElementById("navigation").addEventListener("click", function(event) {
  const button = event.target.closest("[data-page]");
  if (!button) return;

  showPage(button.dataset.page);
  document.getElementById("sidebar").classList.remove("open");
});

function showPage(page) {
  currentPage = page;

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  if (page === "dashboard") {
    document.getElementById("pageTitle").textContent = "Dashboard";
    renderDashboard();
  } else if (page === "laporan") {
    document.getElementById("pageTitle").textContent = "Laporan / Cetak";
    renderReports();
  } else if (modules[page]) {
    document.getElementById("pageTitle").textContent = modules[page].title;
    renderModule(page);
  }
}

function renderDashboard() {
  const data = getData();

  const stats = [
    ["Pemeriksaan", data.pemeriksaan.length, "▤"],
    ["Data LHP", data.lhp.length, "▣"],
    ["Temuan", data.temuan.length, "◈"],
    ["Tindak Lanjut", data.tindaklanjut.length, "✓"]
  ];

  document.getElementById("pageContent").innerHTML = `
    <div class="welcome-panel">
      <h2>Selamat Datang di SIMLHP</h2>
      <p>Sistem Informasi Laporan Hasil Pemeriksaan Inspektorat Kabupaten Deli Serdang.</p>
    </div>

    <h3 class="section-heading">Ringkasan Data</h3>
    <div class="stats-grid">
      ${stats.map((item, index) => `
        <div class="stat-card">
          <div class="stat-top">
            <small>${item[0]}</small>
            <span class="stat-icon">${item[2]}</span>
          </div>
          <h3>${item[1]}</h3>
        </div>
      `).join("")}
    </div>

    <div class="panel">
      <h3>Informasi Aplikasi</h3>
      <p style="font-size:12px;color:#849188;line-height:1.8">
        SIMLHP digunakan sebagai contoh aplikasi pencatatan data pemeriksaan,
        laporan hasil pemeriksaan, temuan, rekomendasi, dan tindak lanjut.
        Data yang tersedia saat pertama kali dibuka merupakan data simulasi,
        bukan data resmi Inspektorat.
      </p>
    </div>
  `;
}

function renderModule(moduleName, search = "") {
  const config = modules[moduleName];
  const data = getData();
  const records = data[moduleName] || [];

  const filtered = records.filter(record =>
    Object.values(record).some(value =>
      String(value ?? "").toLowerCase().includes(search.toLowerCase())
    )
  );

  document.getElementById("pageContent").innerHTML = `
    <div class="toolbar">
      <h3>${config.title}</h3>
      <button class="primary-btn" id="addRecord">+ Tambah Data</button>
    </div>

    <div class="toolbar">
      <input class="search-input" id="searchRecord"
        placeholder="Cari data..." value="${escapeHTML(search)}">
      <span style="font-size:11px;color:#849188">Jumlah data: ${filtered.length}</span>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>NO</th>
            ${config.columns.map(key => `<th>${escapeHTML(getFieldLabel(config, key))}</th>`).join("")}
            <th>AKSI</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(record => {
            const originalIndex = records.indexOf(record);
            return `
              <tr>
                <td>${originalIndex + 1}</td>
                ${config.columns.map(key => `
                  <td>${escapeHTML(record[key] || "-")}</td>
                `).join("")}
                <td>
                  <button class="action-btn edit-btn" data-edit="${originalIndex}">Edit</button>
                  <button class="action-btn delete-btn" data-delete="${originalIndex}">Hapus</button>
                </td>
              </tr>
            `;
          }).join("") : `
            <tr><td colspan="${config.columns.length + 2}">
              <div class="empty-state">Belum ada data yang ditemukan.</div>
            </td></tr>
          `}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById("addRecord").addEventListener("click", () => openModal(moduleName));

  document.getElementById("searchRecord").addEventListener("input", function() {
    const position = this.selectionStart;
    renderModule(moduleName, this.value);
    const input = document.getElementById("searchRecord");
    input.focus();
    input.setSelectionRange(position, position);
  });

  document.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => {
      openModal(moduleName, Number(button.dataset.edit));
    });
  });

  document.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => {
      deleteRecord(moduleName, Number(button.dataset.delete));
    });
  });
}

function getFieldLabel(config, key) {
  const field = config.fields.find(item => item[0] === key);
  return field ? field[1] : key;
}

function openModal(moduleName, index = null) {
  activeModule = moduleName;
  editingIndex = index;

  const config = modules[moduleName];
  const data = getData();
  const record = index !== null ? data[moduleName][index] : {};

  document.getElementById("modalTitle").textContent =
    index === null ? "Tambah " + config.title : "Edit " + config.title;

  document.getElementById("formFields").innerHTML = config.fields.map(field => {
    const [key, label, type, options] = field;
    const value = record[key] ?? "";
    let input = "";

    if (type === "select") {
      input = `
        <select name="${key}" class="form-control" required>
          <option value="">Pilih ${escapeHTML(label)}</option>
          ${options.map(option => `
            <option value="${escapeHTML(option)}" ${value === option ? "selected" : ""}>
              ${escapeHTML(option)}
            </option>
          `).join("")}
        </select>
      `;
    } else if (type === "textarea") {
      input = `<textarea name="${key}" class="form-control" required>${escapeHTML(value)}</textarea>`;
    } else {
      input = `<input name="${key}" type="${type}" class="form-control"
        value="${escapeHTML(value)}" ${type !== "number" ? "required" : ""}>`;
    }

    return `
      <div class="field ${type === "textarea" ? "full" : ""}">
        <label>${escapeHTML(label)}</label>
        ${input}
      </div>
    `;
  }).join("");

  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
  document.getElementById("recordForm").reset();
  editingIndex = null;
  activeModule = null;
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);

document.getElementById("modal").addEventListener("click", function(event) {
  if (event.target === this) closeModal();
});

document.getElementById("recordForm").addEventListener("submit", function(event) {
  event.preventDefault();

  if (!activeModule) return;

  const formData = new FormData(this);
  const record = {};

  formData.forEach((value, key) => {
    record[key] = value.trim();
  });

  const data = getData();

  if (editingIndex === null) {
    data[activeModule].push(record);
  } else {
    data[activeModule][editingIndex] = record;
  }

  saveData(data);
  closeModal();
  showPage(activeModule);
});

function deleteRecord(moduleName, index) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;

  const data = getData();
  data[moduleName].splice(index, 1);
  saveData(data);
  renderModule(moduleName);
}

function renderReports() {
  const data = getData();

  document.getElementById("pageContent").innerHTML = `
    <div class="report-card">
      <h3>Laporan Data SIMLHP</h3>
      <p>
        Halaman ini digunakan untuk melihat ringkasan jumlah data dan
        mencetak laporan dari data yang tersimpan di browser.
      </p>
      <div class="stats-grid">
        <div class="stat-card"><small>Data Pemeriksaan</small><h3>${data.pemeriksaan.length}</h3></div>
        <div class="stat-card"><small>Data LHP</small><h3>${data.lhp.length}</h3></div>
        <div class="stat-card"><small>Data Temuan</small><h3>${data.temuan.length}</h3></div>
        <div class="stat-card"><small>Data OPD</small><h3>${data.opd.length}</h3></div>
      </div>
      <br>
      <button class="primary-btn" id="printReport">Cetak Semua Laporan</button>
    </div>
  `;

  document.getElementById("printReport").addEventListener("click", printReports);
}

function printReports() {
  const data = getData();
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Jendela cetak diblokir. Izinkan pop-up pada browser lalu coba lagi.");
    return;
  }

  let reportHTML = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Laporan SIMLHP</title>
      <style>
        body{font-family:Arial,sans-serif;padding:25px;color:#222}
        h1{text-align:center;font-size:20px}
        h2{font-size:15px;margin-top:28px}
        p{text-align:center;font-size:12px}
        table{width:100%;border-collapse:collapse;margin-top:10px}
        th,td{border:1px solid #777;padding:7px;text-align:left;font-size:10px}
        th{background:#e9eee9}
      </style>
    </head>
    <body>
      <h1>INSPEKTORAT KABUPATEN DELI SERDANG</h1>
      <p>LAPORAN DATA SISTEM INFORMASI LAPORAN HASIL PEMERIKSAAN</p>
  `;

  Object.keys(modules).forEach(moduleName => {
    const config = modules[moduleName];
    const records = data[moduleName] || [];

    reportHTML += `<h2>${escapeHTML(config.title)}</h2>`;

    if (!records.length) {
      reportHTML += `<p style="text-align:left">Belum ada data.</p>`;
      return;
    }

    reportHTML += `<table><thead><tr>`;
    config.columns.forEach(key => {
      reportHTML += `<th>${escapeHTML(getFieldLabel(config, key))}</th>`;
    });
    reportHTML += `</tr></thead><tbody>`;

    records.forEach(record => {
      reportHTML += "<tr>";
      config.columns.forEach(key => {
        reportHTML += `<td>${escapeHTML(record[key] || "-")}</td>`;
      });
      reportHTML += "</tr>";
    });

    reportHTML += "</tbody></table>";
  });

  reportHTML += `
      <p style="margin-top:30px">Dicetak melalui aplikasi SIMLHP.</p>
    </body></html>
  `;

  printWindow.document.open();
  printWindow.document.write(reportHTML);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}

/* LOADING SCREEN DAN PARTIKEL */
function createParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDuration = (5 + Math.random() * 8) + "s";
    particle.style.animationDelay = (Math.random() * 5) + "s";
    particle.style.opacity = Math.random();
    container.appendChild(particle);
  }
}

function startLoading() {
  createParticles();

  const bar = document.getElementById("progressBar");
  const text = document.getElementById("loadingText");
  const loading = document.getElementById("loadingScreen");

  const messages = [
    [0, "Menyiapkan aplikasi..."],
    [25, "Memuat tampilan SIMLHP..."],
    [50, "Menyiapkan dashboard..."],
    [75, "Memeriksa data aplikasi..."],
    [95, "Aplikasi siap digunakan..."]
  ];

  let progress = 0;

  const timer = setInterval(() => {
    progress += 2;
    bar.style.width = progress + "%";

    const current = messages.filter(item => progress >= item[0]).pop();
    if (current) text.textContent = current[1];

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        loading.classList.add("hide");

        if (localStorage.getItem(USER_KEY) === "admin") {
          showApp();
        } else {
          showLogin();
        }

        setTimeout(() => loading.remove(), 900);
      }, 300);
    }
  }, 35);
}

/* MULAI APLIKASI */
document.getElementById("year").textContent = new Date().getFullYear();
startLoading();