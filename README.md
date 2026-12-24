# Smart Parking Management System (RFID)

Aplikasi web frontend untuk memantau dan mensimulasikan keluar-masuk kendaraan berbasis kartu RFID.

## Fitur Saat Ini
- **Halaman Login & Logout (`login.html` & `index.html`):** Navigasi masuk ke dashboard dan tombol logout kembali ke halaman login.
- **Kartu Ringkasan (`summary-grid`):** Menampilkan jumlah total kendaraan, kendaraan berstatus `didalam`, dan kendaraan berstatus `keluar`.
- **Simulasi Tap Kartu RFID:** Panel simulasi tap masuk dan tap keluar (termasuk pilihan saat ada beberapa kendaraan dengan nama/kecocokan sama yang masih berstatus `didalam`) beserta pembaruan waktu, status, banner notifikasi, dan angka ringkasan otomatis.
- **Pencarian Riwayat Parkir:** Menyaring baris data berdasarkan NIM/NIP, nama pengguna, atau nomor plat.

## Struktur Folder
- `login.html` — Halaman login pengguna/petugas
- `index.html` — Halaman utama dashboard dan simulasi tap kartu RFID
- `css/style.css` — Pengaturan tata letak, kartu ringkasan, badge status, dan responsivitas
- `js/app.js` — Logika login/logout, pencarian, simulasi tap masuk/keluar, dan pembaruan ringkasan
- `README.md` — Dokumentasi proyek

## Cara Menjalankan di Lokal
1. Pastikan seluruh file berada di folder proyek `smart-parking-rfid`.
2. Buka `login.html` atau `index.html` menggunakan browser (seperti Chrome atau Edge).
3. Uji fitur pencarian serta simulasi tap masuk dan tap keluar langsung di dashboard.