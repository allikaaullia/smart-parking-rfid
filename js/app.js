const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("username").value;
    if (user.trim() !== "") {
      window.location.href = "index.html";
    }
  });
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    window.location.href = "login.html";
  });
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase();
    const rows = document.querySelectorAll("#riwayatTableBody tr");
    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(keyword) ? "" : "none";
    });
  });
}

function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function updateSummary() {
  const totalEl = document.getElementById("totalCount");
  const insideEl = document.getElementById("insideCount");
  const outsideEl = document.getElementById("outsideCount");
  const rows = document.querySelectorAll("#riwayatTableBody tr");

  if (!totalEl || !insideEl || !outsideEl) return;

  let inside = 0;
  let outside = 0;

  rows.forEach((row) => {
    const statusText = row.cells[6]?.textContent.trim().toLowerCase();
    if (statusText === "didalam") inside += 1;
    if (statusText === "keluar") outside += 1;
  });

  totalEl.textContent = String(rows.length);
  insideEl.textContent = String(inside);
  outsideEl.textContent = String(outside);
}

const tapInBtn = document.getElementById("tapInBtn");
const tapOutBtn = document.getElementById("tapOutBtn");
const statusBanner = document.getElementById("statusBanner");

if (tapInBtn) {
  tapInBtn.addEventListener("click", function () {
    const idVal = document.getElementById("simIdInput").value.trim() || "202515099";
    const nameVal = document.getElementById("simNameInput").value.trim() || "Pengguna RFID";
    const plateVal = document.getElementById("simPlateInput").value.trim() || "B 7788 RF";
    const tbody = document.getElementById("riwayatTableBody");

    if (!tbody) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${tbody.rows.length + 1}</td>
      <td>${idVal}</td>
      <td>${nameVal}</td>
      <td>${plateVal}</td>
      <td>${formatNow()}</td>
      <td>-</td>
      <td><span class="badge badge-inside">didalam</span></td>
    `;
    tbody.appendChild(tr);

    if (statusBanner) {
      statusBanner.textContent = `Tap MASUK berhasil: ${nameVal} (${plateVal})`;
    }
    updateSummary();
  });
}

if (tapOutBtn) {
  tapOutBtn.addEventListener("click", function () {
    const idVal = document.getElementById("simIdInput").value.trim().toLowerCase();
    const nameVal = document.getElementById("simNameInput").value.trim().toLowerCase();
    const plateVal = document.getElementById("simPlateInput").value.trim().toLowerCase();
    const query = idVal || nameVal || plateVal;

    const rows = Array.from(document.querySelectorAll("#riwayatTableBody tr"));

    const insideRows = rows.filter((row) => {
      const statusText = row.cells[6]?.textContent.trim().toLowerCase();
      return statusText === "didalam";
    });

    const matches = insideRows.filter((row) => {
      if (!query) return true;
      const nimText = row.cells[1]?.textContent.toLowerCase() || "";
      const namaText = row.cells[2]?.textContent.toLowerCase() || "";
      const platText = row.cells[3]?.textContent.toLowerCase() || "";

      const matchId = !idVal || nimText.includes(idVal);
      const matchName = !nameVal || namaText.includes(nameVal);
      const matchPlate = !plateVal || platText.includes(plateVal);

      return matchId && matchName && matchPlate;
    });

    if (matches.length === 0) {
      if (statusBanner) {
        statusBanner.textContent = "Tidak ada kendaraan berstatus 'didalam' yang cocok untuk tap keluar.";
      }
      return;
    }

    let targetRow = matches[0];

    if (matches.length > 1) {
      const opsiTeks = matches
        .map((row, idx) => {
          const noUrut = idx + 1;
          const nim = row.cells[1]?.textContent.trim();
          const nama = row.cells[2]?.textContent.trim();
          const plat = row.cells[3]?.textContent.trim();
          return `${noUrut}. ${nama} | NIM/NIP: ${nim} | Plat: ${plat}`;
        })
        .join("\n");

      const pilihan = window.prompt(
        `Ditemukan ${matches.length} kendaraan 'didalam' yang cocok:\n\n${opsiTeks}\n\nKetik nomor urut (1-${matches.length}) yang akan tap keluar:`
      );

      const nomorDipilih = Number(pilihan);
      if (!pilihan || Number.isNaN(nomorDipilih) || nomorDipilih < 1 || nomorDipilih > matches.length) {
        if (statusBanner) {
          statusBanner.textContent = "Tap keluar dibatalkan: silakan pilih nomor kendaraan yang sesuai (atau isi NIM/No. Plat spesifik).";
        }
        return;
      }

      targetRow = matches[nomorDipilih - 1];
    }

    targetRow.cells[5].textContent = formatNow();
    targetRow.cells[6].innerHTML = '<span class="badge badge-outside">keluar</span>';
    if (statusBanner) {
      statusBanner.textContent = `Tap KELUAR berhasil: ${targetRow.cells[2].textContent} (${targetRow.cells[3].textContent})`;
    }
    updateSummary();
  });
}

updateSummary();