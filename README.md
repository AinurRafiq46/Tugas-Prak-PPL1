# Laporan Tugas RESTful API

## 1. Deskripsi Project
API Manajemen Inventori Barang adalah layanan RESTful API sederhana yang dibangun menggunakan Node.js dan Express. API ini berfungsi untuk mengelola stok barang dengan fitur CRUD (Create, Read, Update, Delete) dan telah terintegrasi dalam ekosistem *container* menggunakan Docker.

## 2. Dokumentasi API
**Endpoint List:**
- `GET /api/items` - Mengambil seluruh data barang
- `POST /api/items` - Menambahkan barang baru ke inventori

**Format Response (JSON Standar):**

*Contoh JSON (Success - GET /api/items):*
```json
{
  "status": "OK",
  "data": [
    {
      "id": "1679782345",
      "name": "Lenovo IdeaPad Pro 5i"
    }
  ],
  "message": "Berhasil ambil data"
}
```

*Contoh JSON (Error - POST tanpa data nama yang valid):*
```json
{
  "status": "ERROR",
  "data": null,
  "message": "Gagal menambahkan barang, nama wajib diisi"
}
```

## 3. Panduan Instalasi (Docker)
- **Langkah-langkah menjalankan aplikasi:**
  Buka terminal di dalam direktori proyek, lalu jalankan perintah berikut:
  ```bash
  docker-compose up -d --build
  ```
- **Informasi Port:**
  Aplikasi ini menggunakan pemetaan port `3000:3000`. Artinya, **Host Port** adalah 3000 dan **Container Port** juga 3000. Aplikasi dapat diakses melalui `http://localhost:3000`.

## 4. Alur Kerja Git
- **Branch yang digunakan:** Mengikuti *Standard Feature Branch Flow*, proyek ini menggunakan branch `main`, `develop`, serta beberapa *feature branch* seperti `chore/setup-project`, `feat/api`, `feat/docker`, dan `feat/ci-cd-cs`.
- **Bukti penggunaan Conventional Commits:**
  Pesan *commit* telah mengikuti standar, antara lain:
  - `chore: setup project nodejs dan install express`
  - `feat: menambahkan endpoint CRUD sederhana`
  - `feat: menambahkan konfigurasi dockerfile dan docker-compose`
  - `ci: menambahkan github actions untuk testing dan security scan`
  - `fix: menambahkan fetch-depth 0 untuk gitleaks`

## 5. Status Automasi (GitHub Actions)
- **Penjelasan Workflow:**
  Otomatisasi menggunakan GitHub Actions berjalan setiap kali ada proses *Push* atau *Pull Request* ke branch `main` dan `develop`. Workflow ini menjalankan dua *job* utama:
  1. **CI (Continuous Integration):** Menjalankan *Unit Testing* simulasi untuk memastikan kode aman sebelum di-*merge*.
  2. **CS (Continuous Security):** Menjalankan *Security Scan* menggunakan Gitleaks untuk memastikan tidak ada *credential* atau rahasia yang bocor ke dalam *commit history*.
- **Badge Status:**
  [![API CI/CS Workflow](https://github.com/[USERNAME-GITHUB-KAMU]/[NAMA-REPO-KAMU]/actions/workflows/main.yml/badge.svg)](https://github.com/[USERNAME-GITHUB-KAMU]/[NAMA-REPO-KAMU]/actions/workflows/main.yml)