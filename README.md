# Personal Digital CV — Nisrina Izdihar

Website **Personal Digital CV** interaktif bertema **Pink Aesthetic Modern Portfolio**, dibuat untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** dengan metode **Vibe Coding (AI-Assisted Development)** menggunakan **Claude (Anthropic)**.

> *"Don't just create a CV. Build your digital identity!"*

## Deskripsi

Portofolio pribadi **Nisrina Izdihar**, mahasiswa Sarjana Terapan Teknik Telekomunikasi, Politeknik Negeri Semarang (IPK 3,50), dengan minat pada jaringan komputer dan konfigurasi perangkat Cisco. Seluruh konten bersumber dari CV (`assets/CV_Nisrina_Izdihar.pdf`).

## Konten Website

| Bagian | Isi |
|---|---|
| **Profile (Hero)** | Nama, foto, deskripsi singkat, tombol Explore Portfolio & Download CV |
| **About Me** | Minat, karakter, tujuan karier, statistik singkat |
| **Education** | Politeknik Negeri Semarang (IPK 3,50) dan SMA Negeri 15 Semarang |
| **Skills** | Networking, Broadcast & Media, Soft Skills, Bahasa |
| **Experience** | Indosat (IT Network), Polytechnic Computer Club, Polines TV, PCC Class & Training, World Clean Up Day |
| **Projects** | BRINathon 2026, Implementasi LAN Indosat, Seminar Nasional Techcomfest 2026, PCC Training, Siaran Wisuda 2025, Subnet Lab |
| **Achievements & Certificates** | Peringkat 8 BRINathon 2026, Finalis Duta Baca Semarang 2026, 10 sertifikat lengkap dengan foto (klik untuk memperbesar) |
| **Gallery** | Masonry + lightbox |
| **Contact** | Email (salin/kirim), lokasi, unduh CV, form pesan via `mailto` |

## Fitur Interaktif

- Animasi hero bertahap (staggered), foto & kartu melayang, parallax ringan, sparkle/bubble dekoratif
- Scroll reveal, counter angka, progress ring IPK, marquee, efek tilt pada kartu
- Navbar glassmorphism dengan indikator section aktif, progress bar scroll, menu hamburger mobile
- Filter proyek & sertifikat, modal detail proyek, lightbox sertifikat/galeri (tombol, keyboard ←/→, swipe)
- **Subnet Lab**: kalkulator IPv4/CIDR (network, broadcast, mask, wildcard, rentang host, tampilan biner)
- Mode terang/gelap (tersimpan di `localStorage`), `prefers-reduced-motion`, aksesibilitas keyboard

## Teknologi

- **HTML5** — struktur semantik, ARIA, meta SEO + JSON-LD
- **CSS3** — custom properties, Grid/Flexbox, `backdrop-filter`, animasi keyframes, responsive & print
- **JavaScript (Vanilla ES6+)** — IntersectionObserver, rendering dari data, modal/lightbox
- **Google Fonts** — Fraunces & Plus Jakarta Sans
- Tanpa framework/backend → langsung bisa di-deploy ke Vercel sebagai static site
- **Platform AI Coding:** Claude (Anthropic)

## Struktur Folder

```text
.
├── assets/
│   ├── profile.jpg              # foto hero & about
│   ├── profile-full.jpg         # foto penuh (galeri)
│   ├── avatar.jpg
│   ├── CV_Nisrina_Izdihar.pdf   # file untuk tombol Download CV
│   ├── certificates/            # 10 foto sertifikat (BRIN, Techcomfest, Indosat, CCNA, dll.)
│   └── gallery/                 # 8 foto kegiatan untuk galeri "Potongan Momen"
├── css/style.css
├── js/
│   ├── data.js                  # ← SUMBER DATA: proyek, sertifikat, galeri, link sosial
│   └── main.js                  # interaksi & animasi
├── index.html
└── README.md
```

## Cara Mengedit Konten

1. **Link sosial media** — isi `social.linkedin / instagram / github` di `js/data.js`. Tombolnya otomatis muncul di Hero, Contact, dan Footer (kosong = disembunyikan).
2. **Foto sertifikat** — simpan di `assets/certificates/`, lalu isi `image: "assets/certificates/nama.jpg"` pada item di `data.js`.
3. **Foto dokumentasi / proyek** — simpan di `assets/gallery/`, isi `img` (galeri) atau `images: [...]` (proyek).
4. Teks Hero, About, Education, Skills, dan Experience ada langsung di `index.html`.

## Deploy ke GitHub & Vercel

```bash
git init
git add .
git commit -m "Initial Personal Digital CV"
git branch -M main
git remote add origin https://github.com/USERNAME/personal-digital-cv.git
git push -u origin main
```

Lalu di [vercel.com](https://vercel.com): **Add New → Project** → pilih repository → **Deploy** (Framework Preset: *Other*, tanpa build command).
