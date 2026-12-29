# Portofolio Semester 1 — Elvan Khoirun Annan (`@vranxx`)

Web portofolio *single-page* bergaya **Dual-Mode Bento Grid (Terminal-Minimalis)** tanpa *build step* (`zero-build`), dibangun dengan HTML5, Tailwind CSS CDN, dan Vanilla JavaScript.

## Struktur File

```text
portofolio-elvan/
├── index.html          # Struktur utama, navbar pill, modal, & drawer editor
├── js/
│   ├── data.js         # Satu sumber data (PROFIL, PROYEK, KEGIATAN, TIMELINE, STACK, VIDEO)
│   └── app.js          # Logika tema, Terminal Arch, modal dokumentasi, & ekspor data.js
├── assets/             # Foto profil, dokumentasi kegiatan, & video MP4 lokal
├── .gitignore          # Mengecualikan file sampah OS & folder editor lokal
├── .nojekyll           # Agar GitHub Pages langsung menyajikan file statis
└── README.md           # Panduan proyek ini
```

## Isi Portofolio

- **Hero**: Identitas `@vranxx`, **Terminal Arch Linux (`kitty` / `fastfetch`)** interaktif, jam digital WIB, toggle tema, tautan sosial, & kontak cepat.
- **Proyek Unggulan**: **Cacing Nokia** (`C++`, `ncurses`, tim `token limit`) + terminal sesi `build`, `files`, dan `git log`.
- **Organisasi, Kepemimpinan & Program** (semua dengan tombol **Lihat Dokumentasi**):
  1. Komandan Tingkat Sistem Informasi '26 (`7 November 2026 – Sekarang`)
  2. Adapter HIMAKOM — Divisi Internal (`7 Agustus 2026 – 7 November 2026`)
  3. Volunteer Computer Science Showdown (`25 Oktober 2026 – 22 November 2026`)
  4. Google Gemini Student (`5 Oktober 2026`)
- **Jejak Semester 1**: 5 titik kronologis (Agustus–Desember 2026).
- **Tech Stack**: `Core Programming` (`C++`, `ncurses`), `System & Workflow` (`Arch Linux`, `Hyprland`, `Git & GitHub`, `VS Code`), `Media & Dokumentasi` (`CapCut`).
- **Galeri Video**: 1 slot **Demo Gameplay Cacing Nokia**.

## Cara Mengedit Data & Foto Dokumentasi

1. Letakkan foto di folder `assets/` (lihat `assets/README.txt`).
2. Edit `js/data.js` di VS Code (ubah `email`, `socials`, `repoUrl`, `docUrl`, `avatarUrl`, `videoUrl`), atau buka `index.html` lalu tekan `Ctrl + Shift + E` / klik **Edit** untuk mengedit secara visual dan mengunduh `data.js`.
3. Sebelum dikumpulkan ke dosen, set `showEditButton: false` di `js/data.js` jika ingin menyembunyikan tombol **Edit** di navbar.

## Cara Push ke GitHub & Deploy GitHub Pages

```bash
git init
git add .
git commit -m "feat: portofolio semester 1 vranxx"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Lalu di GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.
