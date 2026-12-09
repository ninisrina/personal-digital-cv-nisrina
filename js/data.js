/* ==========================================================================
   DATA KONTEN — Nisrina Izdihar · Digital CV
   --------------------------------------------------------------------------
   File ini adalah tempat paling mudah untuk mengedit konten.
   • Semua data diambil dari CV (CV_ATS_Nisrina_Izdihar.pdf).
   • Link sosial media dikosongkan -> isi URL-nya, tombolnya otomatis muncul.
   • Foto sertifikat / proyek / dokumentasi: taruh file di folder assets/,
     lalu isi field `image` / `images` / `img`. Kalau kosong, tampil kartu desain.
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
     size : lg | md | sm | wide      tone : a..f (warna kartu)
     icon : nama icon pada sprite di index.html (i-<icon>)
     images : ["assets/gallery/foto.jpg"]  -> tampil sebagai galeri di modal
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
        "Peringkat 8 Riset Nasional pada kompetisi BRINathon (BRIN) 2026 dengan riset pencegahan stunting sejak masa kehamilan.",
      details: [
        "Mengangkat riset pencegahan stunting sejak masa kehamilan melalui deteksi pada ibu hamil.",
        "Menggunakan metode invasif dengan pendekatan multimodal edge AI.",
        "Meraih Peringkat 8 Riset Nasional pada Kompetisi BRINathon yang diselenggarakan BRIN, 2026."
      ],
      tags: ["Edge AI", "Multimodal", "Riset Kesehatan", "BRIN"],
      images: []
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
        "Menerapkan pengetahuan konfigurasi jaringan dari perkuliahan dan sertifikasi CCNA pada lingkungan kerja nyata (2 Februari – 1 Agustus 2026)."
      ],
      tags: ["LAN", "Konektivitas", "Troubleshooting", "CCNA"],
      images: []
    },
    {
      id: "techcomfest",
      title: "Seminar Nasional Techcomfest 2025",
      category: "event",
      catLabel: "Event",
      year: "2025",
      size: "sm",
      tone: "a",
      icon: "megaphone",
      summary:
        "Ketua Pelaksana Seminar Nasional Techcomfest 2025 sekaligus penanggung jawab humas acara.",
      details: [
        "Menjabat Ketua Pelaksana Seminar Nasional Techcomfest 2025 (Polytechnic Computer Club).",
        "Menjadi penanggung jawab hubungan masyarakat pada Lomba Techcomfest dan Seminar Nasional Techcomfest.",
        "Memimpin dan mengoordinasikan kepanitiaan dari perencanaan hingga hari pelaksanaan."
      ],
      tags: ["Kepemimpinan", "Humas", "Koordinasi Acara"],
      images: []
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
        "Mengajar pelatihan konfigurasi jaringan menggunakan perangkat Cisco sebagai Liaison Officer dan pengajar.",
      details: [
        "Mengajar peserta pelatihan konfigurasi jaringan menggunakan perangkat Cisco.",
        "Membimbing praktik langsung pengaturan router, switch, dan troubleshooting jaringan.",
        "Berperan sebagai Liaison Officer dan Pengajar Pelatihan di Polytechnic Computer Club."
      ],
      tags: ["Cisco", "Router", "Switch", "Mengajar"],
      images: []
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
      images: []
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
     group: "cert" (sertifikasi / kompetisi / magang) | "org" (organisasi & acara)
     image: "assets/certificates/nama-file.jpg"  (opsional)                  */
  certificates: [
    { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", year: "", group: "cert", icon: "network", image: "" },
    { title: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy", year: "", group: "cert", icon: "router", image: "" },
    { title: "Sertifikat Magang Wajib IT Network", issuer: "Indosat", year: "2026", group: "cert", icon: "briefcase", image: "" },
    { title: "Sertifikat Lomba IRIFair – BRINathon", issuer: "BRIN", year: "2026", group: "cert", icon: "flask", image: "" },
    { title: "Sertifikat Finalis Duta Baca Kota Semarang", issuer: "Duta Baca Kota Semarang", year: "2026", group: "cert", icon: "book", image: "" },
    { title: "Staff Divisi Humas Polytechnic Computer Club", issuer: "Polytechnic Computer Club · Polines", year: "2024 – 2025", group: "org", icon: "users", image: "" },
    { title: "Humas Seminar Nasional Techcomfest", issuer: "Polytechnic Computer Club · Polines", year: "2025", group: "org", icon: "megaphone", image: "" },
    { title: "Humas Lomba Techcomfest", issuer: "Polytechnic Computer Club · Polines", year: "2025", group: "org", icon: "megaphone", image: "" },
    { title: "Sie Creative Goes To Public", issuer: "Kepanitiaan", year: "2024", group: "org", icon: "sparkle", image: "" },
    { title: "Volunteer World Clean Up Day", issuer: "Kegiatan Sosial", year: "2024", group: "org", icon: "heart", image: "" }
  ],

  /* ----------------------------- GALLERY ----------------------------------
     shape: tall | wide | sq       img: path foto (kosong = kartu kenangan)   */
  gallery: [
    { caption: "Portrait", tag: "Politeknik Negeri Semarang", year: "", shape: "tall", tone: "a", icon: "sparkle", img: "assets/profile-full.jpg" },
    { caption: "Seminar Nasional Techcomfest", tag: "Ketua Pelaksana", year: "2025", shape: "wide", tone: "c", icon: "megaphone", img: "" },
    { caption: "Wisuda Pusat · Polines TV", tag: "Director", year: "2025", shape: "sq", tone: "e", icon: "clapperboard", img: "" },
    { caption: "PCC Class & Training Basic", tag: "Pengajar Pelatihan", year: "2024", shape: "tall", tone: "b", icon: "router", img: "" },
    { caption: "Indosat · IT Network", tag: "Magang Wajib", year: "2026", shape: "wide", tone: "d", icon: "network", img: "" },
    { caption: "Dies Natalis Polines", tag: "Cameraman", year: "2024", shape: "sq", tone: "f", icon: "camera", img: "" },
    { caption: "World Clean Up Day", tag: "Volunteer", year: "2024", shape: "sq", tone: "a", icon: "leaf", img: "" }
  ]
};
