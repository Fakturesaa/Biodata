# Biodata Pribadi

Website biodata pribadi yang menampilkan profil, informasi diri, hobi, dan daftar proyek. Dibangun menggunakan React, TypeScript, dan Vite.

**Demo:** https://biodataa-fakturesa.vercel.app/

## Fitur

- Tampilan profil dan deskripsi singkat
- Informasi biodata pribadi
- Daftar hobi
- Daftar proyek beserta teknologi yang digunakan
- Tampilan responsif untuk berbagai ukuran layar

## Teknologi

- React 19
- TypeScript
- Vite
- CSS
- Oxlint

## Persyaratan

Pastikan perangkat sudah memiliki:

- Node.js versi 18 atau yang lebih baru
- npm

## Instalasi

1. Masuk ke folder proyek:

```bash
cd "Biodata"
```

2. Instal seluruh dependensi:

```bash
npm install
```

3. Jalankan aplikasi dalam mode development:

```bash
npm run dev
```

4. Buka alamat yang ditampilkan oleh Vite pada terminal, biasanya:

```text
http://localhost:5173
```

## Perintah yang Tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server development |
| `npm run build` | Membuat versi produksi |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan Oxlint |

## Struktur Folder

```text
src/
├── assets/          # Gambar profil dan proyek
├── components/      # Komponen React untuk setiap bagian
│   ├── BiodataCard.tsx
│   ├── HobbyCard.tsx
│   ├── ProfileCard.tsx
│   └── ProjectCard.tsx
├── App.tsx          # Komponen utama
├── App.css          # Gaya utama aplikasi
├── index.css        # Gaya global
└── main.jsx         # Entry point aplikasi
```

## Lisensi

Proyek ini dibuat untuk tujuan pembelajaran.