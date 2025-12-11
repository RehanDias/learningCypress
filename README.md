# Cypress Login Testing

Proyek automation testing untuk login testing menggunakan Cypress pada website [SauceDemo](https://www.saucedemo.com/).

## 📋 Daftar Isi

-   [Instalasi](#-instalasi)
-   [Struktur Proyek](#-struktur-proyek)
-   [Cara Menggunakan](#-cara-menggunakan)
-   [Fitur Utama](#-fitur-utama)
-   [Test Cases](#-test-cases)
-   [Troubleshooting](#-troubleshooting)
-   [Dependencies](#-dependencies)
-   [Kontak](#-kontak)

## 🚀 Instalasi

### Prerequisites

-   Node.js (versi 14 atau lebih tinggi)
-   npm atau yarn

### Langkah-langkah Instalasi

1. Clone repository ini

    ```bash
    git clone https://github.com/RehanDias/learningCypress.git
    cd learningCypress
    ```

2. Install dependencies

    ```bash
    npm install
    ```

3. Verifikasi instalasi Cypress
    ```bash
    npx cypress --version
    ```

## 📁 Struktur Proyek

```
cypress/
├── e2e/                          # Test files
│   ├── login.cy.js              # Login test basic
│   ├── loginNew.cy.js           # Login test dengan data array
│   ├── orange.cy.js             # Test lainnya
│   └── saucedemo.cy.js          # Test SauceDemo
├── fixtures/                     # Test data
│   ├── example.json             # Contoh data
│   ├── user.json                # Data user untuk testing
│   └── users.csv                # CSV data user
├── screenshots/                  # Screenshot hasil test (auto-delete saat running)
├── support/                      # Helper & custom commands
│   ├── commands.js              # Custom Cypress commands
│   ├── e2e.js                   # Configuration untuk e2e
│   └── userPage.js              # Page object atau helper
├── cypress.config.js            # Konfigurasi Cypress (dengan fitur auto-delete)
└── package.json                 # Project dependencies
```

## 💻 Cara Menggunakan

### 🟢 Menjalankan semua test (Recommended)

```bash
npm run test
```

**Fitur:** Screenshots lama akan **otomatis dihapus** sebelum test berjalan! 🎯

### 🔵 Menjalankan test dengan Cypress UI

```bash
npm run test:open
```

Membuka Cypress Test Runner untuk interactive testing dan debugging.

### 🟡 Menjalankan test di headed mode

```bash
npm run test:clean
```

Menjalankan test dengan browser window terbuka untuk observasi real-time.

### Menjalankan test file spesifik

```bash
npx cypress run --spec "cypress/e2e/loginNew.cy.js"
```

### Menjalankan test dengan browser tertentu

```bash
npx cypress run --browser chrome
npx cypress run --browser firefox
npx cypress run --browser edge
```

## ✨ Fitur Utama

### 🗑️ Auto-Delete Screenshots

-   **Fitur:** Screenshot lama akan otomatis dihapus sebelum test running
-   **Tanpa perlu command manual** - cukup `npm run test` dan selesai!
-   **Menggunakan:** Built-in Node fs module (tidak perlu dependency tambahan)
-   **Lokasi config:** `cypress.config.js` (event `before:run`)

**Keuntungan:**

-   ✅ Tidak spam dengan screenshot lama
-   ✅ Folder screenshots selalu clean
-   ✅ Folder yang dibuat otomatis saat test berjalan
-   ✅ Hemat storage

## 🧪 Test Cases

### 1. Login Percobaan (loginNew.cy.js)

Test ini melakukan percobaan login dengan 3 kombinasi username dan password:

| No  | Username        | Password     | Expected Result              |
| --- | --------------- | ------------ | ---------------------------- |
| 1   | locked_out_user | secret_sauce | Login failed (user terkunci) |
| 2   | locked_out_user | sauce_secret | Login failed (user terkunci) |
| 3   | standard_user   | secret_sauce | Login berhasil               |

**Fitur:**

-   ✅ Input username dan password
-   ✅ Click login button
-   ✅ Screenshot setiap percobaan
-   ✅ Wait 1 detik untuk stabilitas

### 2. Test Lainnya

-   `login.cy.js` - Login test dasar
-   `saucedemo.cy.js` - Test untuk SauceDemo features
-   `orange.cy.js` - Test lainnya

## 🛠️ Troubleshooting

### Cypress tidak menemukan elemen

-   Pastikan website sudah fully loaded
-   Gunakan `cy.wait()` jika perlu delay tambahan
-   Check selector dengan browser DevTools

### Test gagal saat login

-   Verifikasi credentials yang digunakan
-   Check apakah website saucedemo.com sedang aktif
-   Lihat screenshot di folder `cypress/screenshots/` (akan dibuat saat test berjalan)

### Screenshot tidak tersimpan

-   Pastikan test dijalankan dengan `npm run test` atau `npx cypress run`
-   Screenshot hanya tersimpan jika test gagal (mode default Cypress)

## 📦 Dependencies

-   **cypress** ^14.5.4 - End-to-end testing framework
-   **nodejs** - JavaScript runtime (built-in fs module)

## 📝 NPM Scripts Summary

| Script               | Command                | Fungsi                                             |
| -------------------- | ---------------------- | -------------------------------------------------- |
| `npm run test`       | `cypress run`          | Jalankan semua test + auto-delete screenshots lama |
| `npm run test:open`  | `cypress open`         | Buka Cypress UI untuk interactive testing          |
| `npm run test:clean` | `cypress run --headed` | Jalankan test dengan browser window terbuka        |

## 📧 Kontak

Untuk pertanyaan atau saran, silakan buat issue di repository ini.

---

**Happy Testing! 🎉**
