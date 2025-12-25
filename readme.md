# 📖 MotorCare - Smart Motor Service Advisor

> Aplikasi web untuk mengelola motor dan jadwal servisnya secara offline

## 📋 Daftar Isi

1. [Pendahuluan](#pendahuluan)
2. [Fitur Utama](#fitur-utama)
3. [Cara Menjalankan](#cara-menjalankan)
4. [Panduan Penggunaan](#panduan-penggunaan)
5. [Halaman-Halaman](#halaman-halaman)
6. [Tips & Trik](#tips--trik)
7. [Troubleshooting](#troubleshooting)
8. [Struktur Teknis](#struktur-teknis)
9. [FAQ](#faq)

---

## Pendahuluan

**MotorCare** adalah aplikasi web sederhana untuk membantu Anda mengelola motor dan jadwal servisnya. Aplikasi ini dirancang untuk:
- 🏍️ Mencatat data motor (nama, tahun, KM, tanggal servis terakhir)
- 📋 Menyimpan riwayat servis motor Anda
- 🔔 Memberikan notifikasi kapan saatnya melakukan servis
- 📊 Menampilkan grafik riwayat servis
- 💾 Menyimpan semua data secara offline (tidak perlu internet)

**Teknologi:**
- Semua data disimpan di `localStorage` browser Anda
- Tidak ada server backend - data tidak dikirim ke mana-mana
- Ramah lingkungan karena bekerja offline

---

## Fitur Utama

✅ **Manajemen User (Multi-User Support)**
- Buat username sederhana tanpa password
- Ganti user dengan mudah melalui dropdown
- Setiap user memiliki data motor dan servis terpisah

✅ **Kelola Motor**
- Tambah motor baru dengan informasi lengkap
- Lihat daftar semua motor
- Hapus motor beserta riwayat servisnya

✅ **Detail Motor & Analisis**
- Lihat informasi lengkap motor
- Input KM saat ini untuk mendapatkan rekomendasi servis
- Lihat grafik riwayat servis
- Analisis komponen yang perlu diganti berdasarkan KM

✅ **Catat Servis**
- Input data servis baru (KM, jenis servis, tanggal)
- Riwayat servis ditampilkan dalam bentuk list
- Hapus riwayat servis jika diperlukan

✅ **Notifikasi Servis Otomatis**
- Dashboard menampilkan motor yang memerlukan servis mendesak
- Interval standar:
  - Ganti Oli: setiap 4.000 km
  - Ganti Busi: setiap 10.000 km
  - Ganti Kampas Rem: setiap 15.000 km
  - Servis CVT/Kirian: setiap 8.000 km

---

## Cara Menjalankan

### Syarat Minimal:
- Browser modern (Chrome, Firefox, Safari, Edge)
- Tidak perlu internet (offline-friendly)
- Tidak perlu instalasi atau backend

### Langkah-Langkah:

1. **Buka folder `motorcare-app`** di komputer Anda
2. **Buka file `index.html`** dengan double-click atau drag ke browser
3. **Aplikasi langsung siap digunakan!**

**Alternatif (Opsional):**
- Gunakan Live Server extension VS Code untuk development
- Atau simpan di server web lokal

---

## Panduan Penggunaan

### STEP 1: Akses Halaman Utama

1. Buka file `index.html` di browser Anda
2. Halaman dashboard MotorCare akan muncul

### STEP 2: Login / Pilih User

Ada 2 cara untuk masuk:

**Cara A - Login dengan Username Baru:**
1. Masukkan username di field "Masukkan username"
2. Klik tombol **"Login"**
3. Anda akan masuk sebagai user baru

**Cara B - Pilih User dari Dropdown:**
1. Jika sudah ada user sebelumnya, pilih dari dropdown
2. User akan berubah langsung

### STEP 3: Tambah Motor

1. Klik tombol **"Kelola Motor"** dari dashboard
2. Isi form "Tambah Motor":
   - **Nama Motor**: Contoh "Vario 125"
   - **Tahun**: 2021
   - **KM Terakhir Servis**: 10000
   - **Tanggal Servis Terakhir**: 2025-12-01
3. Klik **"Tambah Motor"**

### STEP 4: Lihat Detail Motor

1. Klik pada kartu motor atau tombol "Detail"
2. Anda akan masuk ke halaman detail motor

### STEP 5: Analisis Servis

1. Isi **"KM Saat Ini"** di halaman detail motor
2. Klik **"Analisis Sekarang"**
3. Sistem menampilkan komponen apa saja yang perlu diganti

### STEP 6: Catat Servis Baru

1. Klik **"Tambah Servis"** dari halaman detail motor
2. Isi form servis:
   - Pilih motor
   - KM saat servis
   - Jenis servis
   - Tanggal servis
3. Klik **"Simpan Servis"**

### STEP 7: Dashboard & Notifikasi

1. Kembali ke halaman utama
2. Lihat:
   - **Ringkasan Cepat**: Daftar motor dan KM terakhir servis
   - **Notifikasi Servis**: Motor yang perlu servis

### STEP 8: Logout

Klik tombol **"Logout"** untuk keluar (data tetap tersimpan)

---

## Halaman-Halaman

### Dashboard (`index.html`)
- Form login dengan username
- Dropdown pilih user
- Ringkasan motor dan KM servis terakhir
- Notifikasi servis yang perlu dilakukan

### Kelola Motor (`motor.html`)
- Form tambah motor baru
- Daftar motor dalam bentuk grid
- Tombol untuk detail motor atau hapus

### Detail Motor (`motor_detail.html`)
- Informasi lengkap motor
- Form input KM saat ini
- Tombol analisis servis
- Grafik riwayat servis
- Tabel riwayat servis
- Tombol tambah servis atau hapus motor

### Tambah Servis (`service_form.html`)
- Form untuk menambahkan riwayat servis
- Dropdown pilih motor
- Field KM, jenis servis, tanggal

---

## Tips & Trik

💡 **Gunakan Username Unik**
- Contoh: "Andi Motor", "Motor Ibu", "Yamaha Saya"

💡 **Input Data Servis Setiap Kali Servis**
- Ini membantu tracking akurat

💡 **Cek Dashboard Secara Berkala**
- Cek setiap minggu untuk notifikasi servis

💡 **Gunakan Catatan di Form Analisis**
- Contoh: "Cek tekanan ban", "Bersihkan filter"

💡 **Data Tersimpan Offline**
- Data hanya di browser lokal, tidak di server
- Jangan hapus browser cache jika tidak ingin kehilangan data

---

## Troubleshooting

### ❌ Data Tidak Tersimpan

**Solusi:**
- Pastikan browser support localStorage
- Jangan gunakan private/incognito mode
- Bersihkan browser cache hanya saat diperlukan

### ❌ Tombol Tidak Bekerja

**Solusi:**
1. Pastikan semua field sudah diisi
2. Buka browser console (F12) dan cek error
3. Refresh halaman dan coba lagi

### ❌ KM Menampilkan "undefined"

**Solusi:**
- Pastikan saat tambah motor, isi KM dengan angka
- Jangan biarkan field kosong
- Refresh halaman

### ❌ Dropdown Pilih Motor Kosong

**Solusi:**
- Pastikan sudah tambah motor di halaman "Kelola Motor"
- Pastikan login dengan user yang benar
- Refresh halaman

### ❌ Notifikasi Servis Tidak Muncul

**Solusi:**
- Input KM saat ini di halaman detail motor
- Klik tombol "Analisis Sekarang"
- Interval yang digunakan: Oli (4000 km), Busi (10000 km), Rem (15000 km), CVT (8000 km)

---

## Struktur Teknis

### Struktur File:
```
motorcare-app/
├── index.html              (Dashboard)
├── motor.html              (Kelola motor)
├── motor_detail.html       (Detail motor)
├── service_form.html       (Form servis)
├── README.md               (Dokumentasi ini)
├── css/
│   ├── style.css          (Gaya utama)
│   └── component.css      (Gaya komponen)
├── js/
│   ├── storage.js         (Manajemen localStorage)
│   ├── app.js             (Logika dashboard)
│   ├── motor.js           (Logika motor)
│   ├── motor_detail.js    (Logika detail motor)
│   ├── service.js         (Logika servis)
│   ├── chart.js           (Grafik)
│   ├── utils.js           (Utility functions)
│   └── ui.js              (UI functions)
├── data/
│   └── interval.json      (Interval servis standar)
└── assets/
    ├── icons/
    └── img/
```

### Berkas Penting:

| File | Fungsi |
|------|--------|
| `storage.js` | Wrapper `localStorage` untuk manajemen data |
| `app.js` | Logika dashboard dan notifikasi |
| `motor.js` | Logika halaman kelola motor |
| `motor_detail.js` | Logika halaman detail motor |
| `service.js` | Logika halaman servis |
| `chart.js` | Grafik riwayat servis |
| `utils.js` | Fungsi utilitas seperti format date |
| `interval.json` | Konfigurasi interval servis (KM) |

### LocalStorage Keys:
- `mc_currentUser` - User yang sedang login
- `mc_users` - Daftar semua user
- `mc_{username}_motors` - Daftar motor untuk user
- `mc_all_users` - Data lengkap servis

### Interval Servis Default (km):
```javascript
oil: 4000,      // Ganti Oli
spark: 10000,   // Ganti Busi
brake: 15000,   // Ganti Kampas Rem
cvt: 8000       // Servis CVT / Kirian
```

---

## FAQ

**Q: Apakah data saya aman?**
A: Data tersimpan di browser lokal Anda saja. Tidak dikirim ke server. Yang perlu diperhatian adalah jangan hapus browser cache/cookies.

**Q: Bisakah saya ganti interval servis?**
A: Ya. Bisa dikustomisasi di file `data/interval.json` atau ubah di `app.js`.

**Q: Bisakah saya backup data?**
A: Ya. Buka DevTools (F12) → Application → Local Storage → Copy data JSON.

**Q: Bagaimana jika saya ganti browser atau device?**
A: Data tidak akan terbawa. Anda perlu pindahkan data via JSON atau catat ulang.

**Q: Apakah aplikasi ini perlu internet?**
A: Tidak perlu. Aplikasi 100% offline.

---

## Lisensi

Gunakan bebas untuk belajar/projek. Tidak ada jaminan.

---

**Versi: 2.0 | Tanggal: Desember 2025**
**Status: ✅ Lengkap & Production Ready**
