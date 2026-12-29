/**
 * ============================================================================
 * js/data.js — Satu Sumber Data (Single Source of Truth)
 * ============================================================================
 * Cara mengedit:
 * 1. Ubah teks di dalam tanda kutip ("...") sesuai kebutuhanmu.
 * 2. Pastikan tanda koma (,) di akhir properti tetap rapi.
 * 3. Untuk foto profil, dokumentasi kegiatan, atau video lokal: letakkan file
 *    di folder `assets/`, lalu tulis path-nya seperti "assets/dok-komti.jpg".
 * 4. Kamu juga bisa menekan Ctrl + Shift + E di browser (atau klik tombol Edit
 *    di navbar) untuk mengubah data secara visual lalu mengunduh data.js baru.
 * 5. Sebelum dikumpulkan ke dosen, ubah `showEditButton: false` jika ingin
 *    menyembunyikan tombol "Edit" di navbar.
 */

const PROFILE = {
  // === IDENTITAS UTAMA ===
  fullName: "Elvan Khoirun Annan",
  shortInitials: "EK",
  handle: "vranxx",
  role: "Mahasiswa Sistem Informasi • Semester 1",
  institution: "Jurusan Ilmu Komputer, FMIPA Universitas Lampung",
  npm: "2617052015",
  statusLabel: "Semester 1 • Open to Collaborate",
  bio: "Mahasiswa Sistem Informasi FMIPA Unila yang aktif berorganisasi, memimpin angkatan, dan mengembangkan proyek terminal berbasis C++, ncurses, serta lingkungan kerja Arch Linux.",

  // === TAMPILAN TOMBOL EDIT ===
  // Ubah ke false jika ingin menyembunyikan tombol "Edit" di navbar (tetap bisa via Ctrl+Shift+E)
  showEditButton: true,

  // === FOTO PROFIL (OPSIONAL) ===
  // Jika kosong atau file belum tersedia di folder assets/, otomatis tampil inisial "EK".
  avatarUrl: "assets/avatar-elvan.jpg",

  // === KONTAK & TAUTAN SOSIAL (OPSIONAL — GANTI BILA SUDAH SIAP) ===
  email: "2617052015@students.unila.ac.id",
  socials: [
    { name: "GitHub", url: "https://github.com/elkiting", handle: "@elkiting", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/elvan-khoirun-annan-38729242b/", handle: "Elvan Khoirun", icon: "linkedin" },
    { name: "Instagram", url: "https://instagram.com/username-kamu", handle: "@elkiting", icon: "instagram" },
    { name: "Discord", url: "https://discord.com", handle: "vranxx", icon: "discord" },
    { name: "YouTube", url: "https://youtube.com", handle: "Demo Karya", icon: "youtube" },
  ],

  // === INFO TERMINAL ARCH LINUX (FASTFETCH DI HERO) ===
  terminal: {
    userHost: "vranxx@arch",
    windowTitle: "kitty — vranxx@arch: ~",
    os: "Arch Linux x86_64",
    host: "HP Victus 16",
    wm: "Hyprland (Wayland)",
    terminal: "kitty",
    editor: "Visual Studio Code",
    shell: "bash / zsh",
    campus: "SI FMIPA Unila",
    cohort: "Angkatan 2026 (Komti)",
  },

  // === CHIP TECH STACK RINGKAS DI HERO ===
  heroStackChips: [
    "C++",
    "ncurses",
    "Arch Linux",
    "Hyprland",
    "Git & GitHub",
    "VS Code",
    "CapCut",
  ],
};

const PROJECTS = [
  {
    id: "cacing-nokia",
    title: "Cacing Nokia — Game Terminal C++ & ncurses",
    category: "Pemrograman",
    period: "Nov–Des 2026",
    type: "Proyek Tim • Semester 1",
    team: "Tim token limit (Elvan Khoirun Annan, Raihan Rahmad, Alita Patricia)",
    role: "Kolaborator Pengembangan & Alur Kerja Git",
    summary:
      "Game Snake klasik berbasis terminal Linux yang dikembangkan menggunakan C++ modular dan pustaka ncurses. Dilengkapi 3 tingkat kesulitan dengan variasi peta, portal teleportasi dua arah, makanan spesial yang menyusut, serta penyimpanan skor tertinggi persisten.",
    tags: ["C++", "ncurses", "Git & GitHub", "Makefile"],
    modularFiles: [
      { name: "game.h", size: "1.4K", desc: "Deklarasi struct, konstanta, & prototipe fungsi" },
      { name: "main.cpp", size: "3.2K", desc: "Menu utama, pemilihan level, & alur permainan" },
      { name: "mekanik.cpp", size: "4.6K", desc: "Gerak, tabrakan, portal dua arah, & highscore.txt" },
      { name: "map.cpp", size: "2.9K", desc: "Definisi 3 peta arena & rintangan level" },
      { name: "visual.cpp", size: "3.1K", desc: "Rendering antarmuka terminal via ncurses" },
    ],
    buildCommands: [
      "make && ./cacing-nokia",
      "g++ main.cpp mekanik.cpp map.cpp visual.cpp -lncurses -o cacing-nokia && ./cacing-nokia",
    ],
    gitLog: [
      { hash: "8a4f2c1", branch: "HEAD -> main", msg: "merge: rilis final 3 level & highscore.txt" },
      { hash: "5d1e9b4", branch: "feat/portal", msg: "feat: tambah portal teleportasi dua arah" },
      { hash: "3c9a0e7", branch: "feat/food", msg: "feat: mekanik makanan spesial menyusut" },
      { hash: "1b2d4f8", branch: "feat/map", msg: "feat: variasi arena Classic, Twin & Cross" },
      { hash: "0f7c8a2", branch: "init", msg: "chore: pecah struktur modular .h & .cpp" },
    ],
    repoUrl: "", // TODO: isi dengan URL repositori GitHub proyek Cacing Nokia
    demoUrl: "",
    highlights: [
      "Arsitektur C++ modular terpisah rapi: game.h, main.cpp, mekanik.cpp, map.cpp, dan visual.cpp.",
      "Kompilasi dan dijalankan langsung di terminal Linux/WSL menggunakan make atau g++ -lncurses.",
      "Fitur lanjutan: portal teleportasi dua arah, makanan spesial yang menyusut seiring waktu, serta penyimpanan skor berbasis file (highscore.txt).",
      "Kolaborasi tim 3 orang menerapkan alur kerja Git feature-branch, rebase, dan merge di GitHub.",
    ],
    specsTableTitle: "Konfigurasi Level & Peta",
    specsTableHeaders: ["Level", "Nama Peta", "Kecepatan (Tick)", "Target Skor"],
    specsTableRows: [
      ["Level 1", "Classic Arena", "120 ms", "50"],
      ["Level 2", "Twin Pillars", "90 ms", "120"],
      ["Level 3", "Cross Labyrinth", "65 ms", "200"],
    ],
  },
];

const ACTIVITIES = [
  {
    id: "komti-si-26",
    title: "Komandan Tingkat Sistem Informasi '26",
    badge: "Kepemimpinan",
    period: "7 November 2026 – Sekarang",
    summary:
      "Mengemban amanah sebagai Komandan Tingkat (Komti) angkatan Sistem Informasi 2026 untuk mengoordinasikan komunikasi, informasi perkuliahan, dan kekompakan angkatan.",
    details: [
      "Menjadi penghubung komunikasi utama antara dosen, program studi, dan mahasiswa Sistem Informasi angkatan 2026.",
      "Mengoordinasikan informasi jadwal, tugas, serta kegiatan kebersamaan angkatan.",
    ],
    // Isi dengan path lokal (misal: "assets/dok-komti.jpg") atau URL gambar/link Google Drive
    docUrl: "assets/dok-komti.jpg",
    docCaption: "Dokumentasi kegiatan & koordinasi sebagai Komandan Tingkat Sistem Informasi '26.",
    docPlaceholderPath: "assets/dok-komti.jpg",
  },
  {
    id: "adapter-himakom-internal",
    title: "Adapter HIMAKOM — Divisi Internal",
    badge: "Organisasi",
    period: "7 Agustus 2026 – 7 November 2026",
    summary:
      "Mengikuti program Adapter Himpunan Mahasiswa Ilmu Komputer (HIMAKOM) pada Divisi Internal selama 3 bulan sebelum mengemban peran Komti.",
    details: [
      "Terlibat dalam aktivitas pengenalan dan pendampingan organisasi di bawah Divisi Internal HIMAKOM.",
      "Menjalani masa keikutsertaan selama 3 bulan sejak 7 Agustus 2026 hingga 7 November 2026.",
    ],
    docUrl: "assets/dok-himakom-internal.jpg",
    docCaption: "Dokumentasi kegiatan Adapter HIMAKOM (Himpunan Mahasiswa Ilmu Komputer) Divisi Internal.",
    docPlaceholderPath: "assets/dok-himakom-internal.jpg",
  },
  {
    id: "volunteer-css",
    title: "Volunteer Computer Science Showdown",
    badge: "Kepanitiaan",
    period: "25 Oktober 2026 – 22 November 2026",
    summary:
      "Berkontribusi sebagai volunteer dalam rangkaian persiapan hingga pelaksanaan acara Computer Science Showdown.",
    details: [
      "Mendukung kelancaran operasional dan kebutuhan teknis/lapangan terutama didepartemen 3 divisi mobile legends selama periode 25 Oktober hingga 22 November 2026."
    ],
    docUrl: "assets/dok-volunteer-css.jpg",
    docCaption: "Dokumentasi keikutsertaan sebagai volunteer pada Computer Science Showdown.",
    docPlaceholderPath: "assets/dok-volunteer-css.jpg",
  },
  {
    id: "google-gemini-student",
    title: "Google Gemini Student",
    badge: "Program Mahasiswa",
    period: "5 Oktober 2026",
    summary:
      "Mengikuti program Google Gemini Student pada 5 Oktober 2026 untuk memperluas wawasan pemanfaatan AI dalam kegiatan akademik.",
    details: [
      "Menyelesaikan keikutsertaan program Google Gemini Student pada tanggal 5 Oktober 2026.",
      "Menerapkan pemahaman dasar pemanfaatan teknologi AI secara produktif dan terarah dalam studi.",
    ],
    docUrl: "",
    docCaption: "Dokumentasi keikutsertaan program Google Gemini Student (5 Oktober 2026).",
    docPlaceholderPath: "assets/dok-gemini-student.jpg",
  },
];

const TIMELINE = [
  {
    period: "7 Agustus 2026",
    title: "Memulai Adapter HIMAKOM — Divisi Internal",
    description:
      "Resmi mengikuti program Adapter Himpunan Mahasiswa Ilmu Komputer (HIMAKOM) pada Divisi Internal selama 3 bulan (7 Agustus – 7 November 2026).",
    tags: ["HIMAKOM", "Divisi Internal", "Organisasi"],
  },
  {
    period: "5 Oktober 2026",
    title: "Mengikuti Google Gemini Student",
    description:
      "Berpartisipasi dalam program Google Gemini Student untuk memperkuat literasi dan pemanfaatan AI di lingkungan perkuliahan.",
    tags: ["Google Gemini Student", "Program"],
  },
  {
    period: "25 Oktober 2026",
    title: "Volunteer Computer Science Showdown",
    description:
      "Mulai berkontribusi sebagai volunteer pada rangkaian acara Computer Science Showdown yang berlangsung hingga 22 November 2026.",
    tags: ["Volunteer", "CSS", "Kepanitiaan"],
  },
  {
    period: "7 November 2026",
    title: "Komandan Tingkat Sistem Informasi '26",
    description:
      "Mulai mengemban peran sebagai Komandan Tingkat (Komti) angkatan Sistem Informasi 2026.",
    tags: ["Komti SI '26", "Kepemimpinan"],
  },
  {
    period: "Nov–Des 2026",
    title: "Pengembangan Game Terminal Cacing Nokia",
    description:
      "Menyelesaikan proyek tim C++ dan ncurses berjudul Cacing Nokia bersama tim token limit (Elvan, Raihan Rahmad, Alita Patricia) dengan alur Git & GitHub modular.",
    tags: ["C++", "ncurses", "token limit"],
  },
];

const TECH_STACK = [
  {
    group: "Core Programming",
    subtitle: "Fondasi pemrograman & antarmuka terminal",
    items: [
      { name: "C++", tip: "Bahasa utama Semester 1 dan pengembangan modular game Cacing Nokia." },
      { name: "ncurses", tip: "Pustaka rendering UI terminal Linux dan penanganan input game real-time." },
    ],
  },
  {
    group: "System & Workflow",
    subtitle: "Lingkungan kerja harian & kolaborasi kode",
    items: [
      { name: "Arch Linux", tip: "Sistem operasi harian (dual-boot) untuk pengembangan dan eksplorasi terminal." },
      { name: "Hyprland", tip: "Tiling window manager Wayland dengan tampilan desktop minimalis." },
      { name: "Git & GitHub", tip: "Kolaborasi tim token limit memakai alur feature-branch, rebase, dan merge." },
      { name: "VS Code", tip: "Editor kode utama untuk mengelola file header (.h) dan implementasi (.cpp)." },
    ],
  },
  {
    group: "Media & Dokumentasi",
    subtitle: "Penyuntingan demo proyek & materi visual",
    items: [
      { name: "CapCut", tip: "Editing video demo gameplay Cacing Nokia untuk keperluan presentasi dan dokumentasi." },
    ],
  },
];

const VIDEOS = [
  {
    id: "demo-cacing-nokia",
    title: "Demo Gameplay Cacing Nokia (Terminal C++ & ncurses)",
    duration: "CapCut Edit",
    platform: "Video Demo Proyek",
    // Isi dengan link YouTube (contoh: "https://youtu.be/xxxxx") atau file lokal ("assets/demo-cacing-nokia.mp4")
    videoUrl: "",
    description:
      "Menampilkan alur permainan di 3 level (Classic Arena, Twin Pillars, Cross Labyrinth), portal teleportasi dua arah, makanan spesial yang menyusut, dan sistem high score berbasis file.",
  },
];

// Objek gabungan (digunakan oleh js/app.js dan fitur Ekspor data.js)
window.PORTFOLIO_DATA = {
  PROFILE,
  PROJECTS,
  ACTIVITIES,
  TIMELINE,
  TECH_STACK,
  VIDEOS,
};
