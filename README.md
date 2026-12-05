# 🐧 Penggo (Penguin Go) — Media Pembelajaran Adaptif untuk Anak Berkebutuhan Khusus (SLB)

**Penggo** adalah aplikasi web edukasi interaktif berbasis **PWA (Offline-First)** yang dirancang khusus untuk membantu guru Sekolah Luar Biasa (SLB) mengajar menggunakan **Smart TV layar sentuh** di dalam kelas, maupun perangkat tablet/HP di rumah.

> 🔗 **Live Demo:** `[LinkDemoKamu]` *(isi setelah deploy ke Cloudflare Pages)*

---

## 🎯 Latar Belakang & Masalah yang Diselesaikan

Anak Berkebutuhan Khusus (ABK) memiliki cara belajar dan kebutuhan sensorik yang sangat berbeda. Dalam satu lingkungan sekolah, guru sering kesulitan menemukan media ajar digital yang:
1. Ramah untuk disentuh anak di **Smart TV layar besar** di depan kelas.
2. Mampu beradaptasi dengan kebutuhan **sensorik & kognitif** masing-masing anak tanpa memicu *sensory overload* atau frustrasi.
3. Tetap berjalan lancar meskipun **koneksi WiFi sekolah tidak stabil**.

---

## ✨ Fitur Utama (Versi 1.0)

### 1. Arsitektur "1 Mesin Belajar, 3 Mode Adaptif"
Begitu guru memilih mode murid, seluruh palet warna, kontras, perilaku animasi, hingga kecepatan suara berubah secara otomatis:
* 💛 **Mode Tunagrahita:** Warna ceria hangat, suara Text-to-Speech dibacakan lebih pelan dan jelas, serta apresiasi visual yang meriah.
* 🌿 **Mode Autis (*Sensory-Friendly*):** Palet warna pastel lembut, **animasi berlebih otomatis dimatikan** (*reduced motion*) untuk mencegah kewalahan sensorik.
* 👁️ **Mode Tunarungu (*Visual-First*):** Kontras teks tinggi, pemenggalan suku kata (`KU - CING`), indikator bunyi berbasis teks, dan umpan balik visual yang kuat.

### 2. Pengalaman Belajar Tanpa Hukuman (*Errorless & Gentle Feedback*)
* **Ayo Kenalan! (Eksplorasi Sentuh):** Anak menyentuh kartu visual untuk mendengar nama, pemenggalan kata, dan suara khas objek.
* **Ayo Bermain! (Mini-Game Tebak Gambar):** Soal diacak otomatis. Jika anak salah menyentuh gambar, **tidak ada hukuman atau suara keras**—kartu yang salah hanya meredup pelan agar anak tetap percaya diri mencoba lagi hingga berhasil.

### 3. Optimasi Smart TV & Offline-First (PWA)
* Tombol **Layar Penuh (*Fullscreen*)** dan **Tips Guru** (*modal panduan mengajar per mode*).
* Dukungan **PWA (*Service Worker*)** sehingga aplikasi dapat di-install di Smart TV/HP dan tetap berjalan saat **offline**.
* **Mesin Suara Hybrid:** Mendukung pemutaran audio MP3 ekspresif dengan *fallback* otomatis ke Web Speech API Bahasa Indonesia.

---

## 🛠️ Tech Stack

* **Frontend:** React 19 + Vite
* **Styling & Animasi:** Tailwind CSS v4 + Framer Motion + Lucide Icons
* **State & Storage:** React Context API + `localStorage`
* **Audio:** Hybrid Audio Player + Web Speech API (`id-ID`)
* **PWA:** `vite-plugin-pwa` (Workbox Offline Caching)
* **Hosting & CI/CD:** Cloudflare Pages (Terintegrasi dengan GitHub)

---

## 📂 Struktur Arsitektur Folder

```text
src/
├── components/   # Komponen UI reusable (PenggoMascot SVG, Navbar + Tips Guru)
├── config/       # Konfigurasi tema, kontras, dan aturan 3 Mode ABK
├── context/      # ModeContext untuk state global & sinkronisasi localStorage
├── data/         # Data materi pembelajaran terstruktur (JSON-like modules)
├── pages/        # Halaman aplikasi (ModeSelection, Dashboard, ExplorePage, GamePage)
└── utils/        # Utilitas mesin suara hybrid (speech.js)