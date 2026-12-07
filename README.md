# Portofolio Pribadi

Website portofolio satu halaman untuk memperkenalkan profil, kemampuan, proyek, dan informasi kontak. Dibangun dengan React, TypeScript, dan Vite.

**Demo:** [buka portofolio](https://biodataa-fakturesa.vercel.app/)

## Fitur

- Hero profil dengan navigasi ke setiap bagian halaman
- Bagian Tentang saya dan kelompok skill
- Galeri proyek dengan filter teknologi dan detail proyek
- Tombol tema gelap dan terang
- Bagian kontak dengan email serta tautan sosial
- Layout responsif untuk ponsel, tablet, dan desktop
- Seluruh isi halaman dikelola dari `src/data/data.ts`

## Screenshot

Simpan tangkapan layar terbaru dari halaman portofolio di `public/image/portfolio-preview.webp`, lalu tambahkan ke bagian ini:

```md
![Screenshot portofolio](public/image/portfolio-preview.webp)
```

Ambil screenshot setelah halaman demo menampilkan versi terbaru. Gunakan format WebP dan pastikan ukurannya tidak lebih dari 300 KB.

## Persyaratan

- Node.js dan npm

## Instalasi dan menjalankan aplikasi

Jalankan perintah berikut dari folder proyek:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal, biasanya `http://localhost:5173`.

## Perintah yang tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi di `dist/` |
| `npm run preview` | Menampilkan versi hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan Oxlint |

## Struktur proyek

```text
public/
└── image/                 # Foto profil dan gambar proyek WebP
src/
├── components/
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   ├── ProfileCard.tsx
│   ├── ProjectGallery.tsx
│   └── SkillsSection.tsx
├── data/
│   └── data.ts            # Sumber seluruh konten halaman
├── App.tsx                # Menyusun bagian halaman dan tema
├── App.css                # Tampilan dan layout responsif
├── index.css              # Reset gaya global
└── main.jsx               # Entry point React dan Vite
```

## Deploy

Proyek ini dapat di-deploy ke Vercel atau Netlify. Hubungkan repository GitHub, lalu gunakan pengaturan build berikut:

- Build command: `npm run build`
- Output directory: `dist`

## Lisensi

Proyek ini dibuat untuk tujuan pembelajaran.
