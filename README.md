# Cypress Automation Testing

Proyek automation testing menggunakan Cypress untuk menguji berbagai skenario pada website [SauceDemo](https://www.saucedemo.com/) dan [OrangeHRM](https://opensource-demo.orangehrmlive.com/).

## 📋 Daftar Isi

-   [Instalasi](#-instalasi)
-   [Struktur Proyek](#-struktur-proyek)
-   [Cara Menggunakan](#-cara-menggunakan)
-   [Fitur Utama](#-fitur-utama)
-   [Test Cases](#-test-cases)
-   [Troubleshooting](#-troubleshooting)
-   [Dependencies](#-dependencies)
-   [NPM Scripts](#-npm-scripts-summary)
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

### 1. Login Basic Testing (login.cy.js)

Test login dasar dengan validasi error handling:

| TC   | Deskripsi                                | Username      | Password       | Expected Result                                     |
| ---- | ---------------------------------------- | ------------- | -------------- | --------------------------------------------------- |
| TC01 | Berhasil login dengan user standard_user | standard_user | secret_sauce   | Redirect ke /inventory.html dengan tampil Products  |
| TC02 | Gagal login dengan password salah        | standard_user | wrong_password | Error message: "Username and password do not match" |
| TC03 | Error ketika input kosong                | (kosong)      | (kosong)       | Error message: "Username is required"               |

**Fitur:**

-   ✅ Validasi login success
-   ✅ Validasi error handling
-   ✅ Validasi required fields

---

### 2. Login dari CSV Data (loginNew.cy.js)

Test login menggunakan data dari file CSV dengan dynamic testing:

| No  | Fitur           | Deskripsi                                         |
| --- | --------------- | ------------------------------------------------- |
| 1   | CSV Parser      | Membaca file `users.csv` dari fixtures            |
| 2   | Dynamic Login   | Loop login dengan semua user dari CSV             |
| 3   | Screenshot      | Capture screenshot untuk setiap percobaan login   |
| 4   | Data Validation | Validasi struktur CSV (kolom username & password) |

**Data CSV Structure:**

```csv
username,password
locked_out_user,secret_sauce
locked_out_user,sauce_secret
standard_user,secret_sauce
```

**Fitur:**

-   ✅ Membaca data dari CSV dinamis
-   ✅ Validasi file CSV ada dan berisi data
-   ✅ Screenshot setiap percobaan login
-   ✅ Wait 1 detik untuk stabilitas

---

### 3. SauceDemo Full Workflow Testing (saucedemo.cy.js)

Test scenario lengkap dari login hingga checkout dengan berbagai teknik:

#### TC01_Login with Hardcode

-   Login dengan credentials hardcode
-   Add product ke cart
-   Checkout dengan user information
-   Validasi order berhasil

**Flow:**

```
Login → Add to Cart → View Cart → Checkout → Fill Info → Finish Order
```

#### TC02_Login with POM (Page Object Model)

-   Menggunakan Page Object Model pattern
-   Reusable functions di `userPage.js`
-   Login dengan data dari `user.json`
-   Validasi product visible

**Keuntungan POM:**

-   ✅ Code lebih maintainable
-   ✅ Mudah di-reuse
-   ✅ Separation of concerns

#### TC03_Login with Driven Data Test (JSON)

-   Login menggunakan data dari file `user.json`
-   Test case untuk invalid user (locked_out_user)
-   Validasi error message muncul

---

### 4. OrangeHRM Form Testing (orange.cy.js)

Test interaction dengan berbagai element pada website OrangeHRM:

| Element              | Tindakan              | Expected Result                   |
| -------------------- | --------------------- | --------------------------------- |
| Username Input       | Type "Admin"          | Input berisi "Admin"              |
| Password Input       | Type "admin123"       | Input berisi "admin123"           |
| Login Button         | Click                 | Redirect ke /dashboard            |
| First Name Input     | Clear & type "Achmad" | Nilai berubah menjadi "Achmad"    |
| Nationality Dropdown | Select "Indonesian"   | Dropdown menampilkan "Indonesian" |
| Gender Radio Button  | Click "Male"          | Radio button Male terpilih        |
| Checkbox             | Check value 2         | Checkbox ter-check                |
| Save Button          | Click                 | Success message muncul            |

**Fitur Testing:**

-   ✅ Text input handling
-   ✅ Dropdown selection
-   ✅ Radio button interaction
-   ✅ Checkbox interaction
-   ✅ Form submission
-   ✅ Success validation

---

### Summary Semua Test

| File              | Fokus Testing                     | Teknik                    | Target Website |
| ----------------- | --------------------------------- | ------------------------- | -------------- |
| `login.cy.js`     | Login validation & error handling | Hardcode selectors        | SauceDemo      |
| `loginNew.cy.js`  | Dynamic login data                | CSV file reading          | SauceDemo      |
| `saucedemo.cy.js` | Complete workflow & POM pattern   | Hardcode, POM, JSON data  | SauceDemo      |
| `orange.cy.js`    | Form elements interaction         | Dropdown, radio, checkbox | OrangeHRM      |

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
