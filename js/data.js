/* ==========================================================================
   DATA KONTEN — Nisrina Izdihar · Digital CV
   --------------------------------------------------------------------------
   File ini adalah tempat paling mudah untuk mengedit konten.
   • Link sosial media dikosongkan -> isi URL-nya, tombolnya otomatis muncul.
   • Foto: simpan di assets/gallery/ atau assets/certificates/, lalu isi path-nya.
   ========================================================================== */

window.CV_DATA = {
  profile: {
    name: "Nisrina Izdihar",
    email: "nsrnizdihar@gmail.com",
    location: "Semarang, Jawa Tengah",
    cv: "assets/CV_Nisrina_Izdihar.pdf"
  },

  /* Isi dengan URL lengkap, contoh: "https://www.linkedin.com/in/username" */
  social: {
    linkedin: "",
    instagram: "",
    github: ""
  },

  /* ---------------------------- PROJECTS ---------------------------------
     size : lg | md | sm | wide      tone : a..f (warna kartu bila tanpa foto)
     images : foto/sertifikat -> gambar pertama jadi thumbnail, semuanya masuk
              galeri di modal.  pos / heroPos : posisi crop (object-position)
     lab: true -> tombol membuka Subnet Lab                               */
  projects: [
    {
      id: "brinathon",
      title: "BRINathon 2026 — Riset Pencegahan Stunting",
      category: "research",
      catLabel: "Research",
      year: "2026",
      size: "lg",
      tone: "c",
      icon: "flask",
      summary:
        "Finalis BRIN Idea Marathon (BRINathon) di Indonesia Research and Innovation Fair 2026 dengan riset pencegahan stunting sejak masa kehamilan. Peringkat 8 Riset Nasional.",
      details: [
        "Mengangkat riset pencegahan stunting sejak masa kehamilan melalui deteksi pada ibu hamil dengan metode invasif dan pendekatan multimodal edge AI.",
        "Finalis Klaster Ilmu Teknologi dan Teknik Rekayasa Terapan, BRIN Idea Marathon (BRINATHON), Indonesia Research and Innovation Fair 2026 — Jakarta, 24 September 2026.",
        "Berkompetisi sebagai Tim Inikmiging — Politeknik Negeri Semarang; meraih Peringkat 8 Riset Nasional."
      ],
      tags: ["Edge AI", "Multimodal", "Riset Kesehatan", "IRIFair 2026"],
      images: ["assets/gallery/irifair-brinathon-2026.jpg", "assets/certificates/brin-brinathon-finalis.jpg"],
      pos: "50% 62%", heroPos: "50% 58%"
    },
    {
      id: "indosat",
      title: "Implementasi & Troubleshooting LAN — Indosat",
      category: "networking",
      catLabel: "Networking",
      year: "2026",
      size: "md",
      tone: "b",
      icon: "network",
      summary:
        "Magang wajib IT Network selama 7 bulan: menerapkan LAN, menguji konektivitas, dan memecahkan masalah jaringan.",
      details: [
        "Menerapkan jaringan area lokal (LAN) sebagai penghubung antarperangkat dan antarjaringan untuk mendukung konektivitas operasional.",
        "Melakukan pengujian konektivitas dan pemecahan masalah (troubleshooting) pada jaringan LAN.",
        "Menerapkan pengetahuan konfigurasi jaringan dari perkuliahan dan sertifikasi CCNA pada lingkungan kerja nyata (2 Februari – 1 Agustus 2026).",
        "Mengikuti Onboarding & Training Skill Program Magang Indosat Ooredoo Hutchison (7 Juli 2026) dan Automation Webinar UiPath x IOH (21 Juli 2026)."
      ],
      tags: ["LAN", "Konektivitas", "Troubleshooting", "CCNA"],
      images: [
        "assets/gallery/indosat-magang-1.jpg",
        "assets/gallery/indosat-magang-2.jpg",
        "assets/certificates/indosat-onboarding.jpg",
        "assets/certificates/indosat-uipath-webinar.jpg"
      ],
      pos: "50% 72%", heroPos: "50% 45%"
    },
    {
      id: "techcomfest",
      title: "Seminar Nasional Techcomfest 2026",
      category: "event",
      catLabel: "Event",
      year: "2026",
      size: "sm",
      tone: "a",
      icon: "megaphone",
      summary:
        "Ketua Pelaksana Seminar Nasional Techcomfest 2026 sekaligus Wakil Ketua Pelaksana Techcomfest Web Application Competition 2026.",
      details: [
        "Menjabat Ketua Pelaksana Seminar Nasional Techcomfest 2026 bertema “From Zero to AI Hero: Start Your First Step with Artificial Intelligence” (20 Januari 2026).",
        "Menjabat Wakil Ketua Pelaksana Techcomfest Web Application Competition 2026 bertema “SYNC REALITY: Shaping the Future of Digital Experience”.",
        "Sebelumnya bertanggung jawab di bidang humas pada Seminar Nasional dan Lomba Techcomfest 2025 (Polytechnic Computer Club)."
      ],
      tags: ["Kepemimpinan", "Humas", "Koordinasi Acara"],
      images: [
        "assets/gallery/speech-techcomfest-2026.jpg",
        "assets/certificates/ketua-pelaksana-techcomfest-2026.jpg",
        "assets/certificates/wakil-ketua-techcomfest-2026.jpg"
      ],
      pos: "50% 45%", heroPos: "50% 48%"
    },
    {
      id: "pcc-training",
      title: "PCC Class & Training Basic — Cisco",
      category: "networking",
      catLabel: "Networking",
      year: "2024",
      size: "sm",
      tone: "d",
      icon: "router",
      summary:
        "Pemateri pelatihan konfigurasi jaringan menggunakan perangkat Cisco sebagai Liaison Officer dan pengajar.",
      details: [
        "Menjadi pemateri pada pelatihan konfigurasi jaringan menggunakan perangkat Cisco.",
        "Membimbing praktik langsung pengaturan router, switch, dan troubleshooting jaringan.",
        "Berperan sebagai Liaison Officer dan Pengajar Pelatihan di Polytechnic Computer Club."
      ],
      tags: ["Cisco", "Router", "Switch", "Mengajar"],
      images: ["assets/gallery/pcc-training-basic.jpg"],
      pos: "50% 50%", heroPos: "50% 45%"
    },
    {
      id: "wisuda",
      title: "Siaran Wisuda Pusat 2025 — Polines TV",
      category: "media",
      catLabel: "Media",
      year: "2025",
      size: "sm",
      tone: "e",
      icon: "clapperboard",
      summary:
        "Director siaran Wisuda Pusat 2025: mengoordinasikan kru, mengatur alur acara, dan menjaga kualitas siaran.",
      details: [
        "Menjadi Director pada siaran Wisuda Pusat 2025.",
        "Mengoordinasikan kru, mengatur alur acara, dan menjaga kualitas siaran.",
        "Sebelumnya bertugas sebagai Cameraman pada acara Dies Natalis Polines 2024."
      ],
      tags: ["Directing", "Broadcast", "Koordinasi Kru"],
      images: ["assets/gallery/polines-tv-wisuda.jpg"],
      pos: "50% 40%", heroPos: "50% 30%"
    },
    {
      id: "subnet-lab",
      title: "Subnet Lab — Kalkulator IP & CIDR",
      category: "web",
      catLabel: "Web · Interactive",
      year: "2026",
      size: "wide",
      tone: "f",
      icon: "calculator",
      summary:
        "Alat interaktif di website ini untuk menghitung network, broadcast, rentang host, dan melihat bit jaringan vs host. Coba langsung!",
      details: [
        "Dibuat dengan HTML5, CSS3, dan JavaScript murni sebagai bagian dari Digital CV ini.",
        "Menghitung netmask, wildcard, network, broadcast, rentang host, dan jumlah host dari alamat IPv4 + prefix CIDR.",
        "Menampilkan representasi biner 32-bit dengan pewarnaan bit network dan bit host."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Vibe Coding"],
      images: [],
      lab: true
    }
  ],

  /* -------------------------- CERTIFICATES --------------------------------
     group: "cert" (sertifikasi / kompetisi / magang) | "org" (organisasi & acara) */
  certificates: [
    { title: "Finalis BRINathon — IRIFair 2026", issuer: "BRIN · Indonesia Research and Innovation Fair", year: "2026", group: "cert", icon: "flask", image: "assets/certificates/brin-brinathon-finalis.jpg" },
    { title: "Ketua Pelaksana — Seminar Nasional Techcomfest 2026", issuer: "Politeknik Negeri Semarang · PCC", year: "2026", group: "org", icon: "crown", image: "assets/certificates/ketua-pelaksana-techcomfest-2026.jpg" },
    { title: "Wakil Ketua Pelaksana — Techcomfest Web Application Competition 2026", issuer: "Politeknik Negeri Semarang · PCC", year: "2026", group: "org", icon: "crown", image: "assets/certificates/wakil-ketua-techcomfest-2026.jpg" },
    { title: "Onboarding & Training Skill — Program Magang Indosat", issuer: "Indosat Ooredoo Hutchison", year: "2026", group: "cert", icon: "briefcase", image: "assets/certificates/indosat-onboarding.jpg" },
    { title: "Automation Webinar: UiPath x IOH", issuer: "Indosat Ooredoo Hutchison · UiPath", year: "2026", group: "cert", icon: "cpu", image: "assets/certificates/indosat-uipath-webinar.jpg" },
    { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", year: "2024", group: "cert", icon: "network", image: "assets/certificates/ccna-intro-networks.jpg" },
    { title: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy", year: "2025", group: "cert", icon: "router", image: "assets/certificates/ccna-srwe.jpg" },
    { title: "Sie Humas — Seminar Nasional Techcomfest 2025", issuer: "Politeknik Negeri Semarang · PCC", year: "2025", group: "org", icon: "megaphone", image: "assets/certificates/humas-seminar-techcomfest-2025.jpg" },
    { title: "Sie Humas — Techcomfest Competition 2025", issuer: "Politeknik Negeri Semarang · PCC", year: "2025", group: "org", icon: "megaphone", image: "assets/certificates/humas-competition-techcomfest-2025.jpg" },
    { title: "Volunteer — World Clean Up Day 2024", issuer: "BEM Polines · Kementerian Lingkungan Hidup", year: "2024", group: "org", icon: "leaf", image: "assets/certificates/volunteer-wcud-2024.jpg" }
  ],

  /* ----------------------------- GALLERY ----------------------------------
     shape: tall | wide | sq       img: path foto       pos: posisi crop      */
  gallery: [
    { caption: "Sambutan Ketua Pelaksana", tag: "Seminar Nasional Techcomfest", year: "2026", shape: "tall", tone: "c", icon: "megaphone", img: "assets/gallery/speech-techcomfest-2026.jpg", pos: "50% 50%" },
    { caption: "IRIFair 2026 · BRINathon", tag: "Kompetisi Riset Nasional", year: "2026", shape: "wide", tone: "b", icon: "flask", img: "assets/gallery/irifair-brinathon-2026.jpg", pos: "50% 55%" },
    { caption: "Magang di Indosat", tag: "IT Network Intern", year: "2026", shape: "tall", tone: "d", icon: "network", img: "assets/gallery/indosat-magang-1.jpg", pos: "50% 70%" },
    { caption: "Indosat Ooredoo Hutchison", tag: "Program Magang", year: "2026", shape: "wide", tone: "a", icon: "briefcase", img: "assets/gallery/indosat-magang-2.jpg", pos: "50% 40%" },
    { caption: "Finalis Duta Baca", tag: "Kota Semarang", year: "2026", shape: "wide", tone: "e", icon: "book", img: "assets/gallery/duta-baca-semarang.jpg", pos: "50% 40%" },
    { caption: "Pemateri PCC Class & Training Basic", tag: "Cisco Networking", year: "2024", shape: "wide", tone: "f", icon: "router", img: "assets/gallery/pcc-training-basic.jpg", pos: "50% 45%" },
    { caption: "HUT UKM PCC", tag: "Polytechnic Computer Club", year: "", shape: "wide", tone: "c", icon: "users", img: "assets/gallery/hut-ukm-pcc.jpg", pos: "50% 40%" },
    { caption: "Director Wisuda Pusat · Polines TV", tag: "Broadcast Crew", year: "2025", shape: "tall", tone: "a", icon: "clapperboard", img: "assets/gallery/polines-tv-wisuda.jpg", pos: "50% 45%" },
    { caption: "Portrait", tag: "Politeknik Negeri Semarang", year: "", shape: "tall", tone: "a", icon: "sparkle", img: "assets/profile-full.jpg", pos: "50% 18%" }
  ]
};
