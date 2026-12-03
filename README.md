# Kalkulator Pintar

Aplikasi kalkulator web responsif buatan **Fikside (Thefikside)**, dikembangkan sebagai project pembelajaran dan portofolio menggunakan React, TypeScript, dan Vite.

Repository: https://github.com/fikriandarlan/kalkukolor

## Fitur yang sudah tersedia

- Operasi penjumlahan, pengurangan, perkalian, dan pembagian.
- Angka desimal, persen, dan perubahan tanda positif/negatif.
- Tombol AC (reset), backspace, serta dukungan keyboard.
- Format angka Indonesia pada tampilan (titik sebagai pemisah ribuan, koma sebagai desimal).
- Riwayat maksimal 30 perhitungan, tersimpan di `localStorage` browser.
- Tampilan responsif dengan branding Thefikside dan footer Fikside.

**Catatan:** versi saat ini merupakan kalkulator dasar. Kalkulator saintifik, konversi satuan, finansial, dan asisten AI masih dalam rencana pengembangan.

## Teknologi yang digunakan

| Teknologi | Kegunaan |
| --- | --- |
| React 19 | Komponen dan interaksi antarmuka |
| TypeScript 6 | Pengetikan statis |
| Vite 8 | Development server dan build |
| HTML5 + CSS3 | Struktur dan desain responsif |
| JavaScript (ES Modules) | Logika interaksi dan perhitungan |
| Browser localStorage | Menyimpan riwayat tanpa akun atau database |
| ESLint | Pemeriksaan kualitas kode |
| Git dan GitHub | Version control dan kolaborasi |

**Pengujian:** Vitest digunakan pada branch pengembangan `feature/calculator-testing`. Pengujian belum digabungkan ke branch `main`.

## Persyaratan

- Node.js dan npm (project dikembangkan menggunakan Node.js 24 dan npm 11).
- Git (untuk clone repository).
- Browser modern.

## Cara menjalankan di komputer lokal

### 1. Clone repository

```bash
git clone https://github.com/fikriandarlan/kalkukolor.git
cd kalkukolor
```

Jika project sudah tersedia di `C:\Users\support\fikside\kalkulator`, gunakan folder tersebut tanpa melakukan clone ulang.

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal (umumnya `http://localhost:5173/`).

### 4. Build untuk production

```bash
npm run build
```

Hasil build berada di folder `dist/`.

### 5. Preview hasil build

```bash
npm run preview
```

Buka alamat yang ditampilkan terminal.

### 6. Pemeriksaan kode

```bash
npm run lint
```

### 7. Unit testing (branch pengembangan)

Pada branch `feature/calculator-testing`, setelah dependensi terpasang:

```bash
npx vitest run
```

Pengujian ini mencakup operasi aritmetika, bilangan negatif/desimal, dan hasil tidak valid (misalnya pembagian dengan nol). Pastikan branch tersebut sudah tersedia sebelum menjalankannya.

## Cara memakai kalkulator

1. Ketik angka menggunakan tombol di layar atau keyboard.
2. Pilih operator `+`, `−`, `×`, atau `÷`, lalu masukkan angka berikutnya.
3. Tekan `=` atau Enter untuk melihat hasil.
4. Gunakan AC atau Escape untuk mereset, dan Backspace untuk menghapus satu karakter.
5. Klik tombol riwayat untuk melihat atau menghapus perhitungan sebelumnya.

Data riwayat berada di browser yang digunakan; tidak disimpan ke server.

## Struktur utama

```text
public/              # Favicon dan aset publik
src/
  App.tsx            # Antarmuka dan interaksi utama
  App.css            # Styling aplikasi
  index.css          # Styling global
  main.tsx           # Entry point React
index.html
package.json
vite.config.ts
```

Pada branch testing, fungsi hitung dipisahkan ke `src/utils/calculator.ts` dan pengujian berada di `src/utils/calculator.test.ts`.

## Rencana pengembangan

- [x] Kalkulator dasar dan UI responsif
- [x] Riwayat perhitungan lokal
- [x] Integrasi repository GitHub
- [ ] Merge pengujian unit Vitest ke `main`
- [ ] Kalkulator saintifik
- [ ] Konversi satuan
- [ ] Kalkulator finansial
- [ ] Penjelasan langkah perhitungan
- [ ] Asisten AI
- [ ] Demo online

---

**Thefikside** · Fikside - © 2026
