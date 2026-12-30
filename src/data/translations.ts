import { Language, Project, SkillCategory, CareerExperience, Education, Certification, DesktopShortcut, ClippyKnowledgeItem } from '../types/portfolio';

export interface TranslationData {
  languageName: string;
  langCode: Language;
  flag: string;
  personal: {
    name: string;
    handle: string;
    title: string;
    email: string;
    location: string;
    status: string;
    bio: string;
    github: string;
    linkedin: string;
    systemSpecs: {
      os: string;
      cpu: string;
      memory: string;
      graphics: string;
      systemType: string;
    };
  };
  ui: {
    start: string;
    shutDown: string;
    programs: string;
    documents: string;
    settings: string;
    help: string;
    run: string;
    ok: string;
    cancel: string;
    apply: string;
    ready: string;
    address: string;
    search: string;
    properties: string;
    viewSource: string;
    launchDemo: string;
    printResume: string;
    copyEmail: string;
    copied: string;
    soundEnabled: string;
    soundDisabled: string;
    switchLanguage: string;
    crtFilter: string;
    recruiterFastPass: string;
    featured: string;
    highlights: string;
    fullStackArch: string;
    objectsFound: string;
    sendTransmission: string;
    yourName: string;
    yourEmail: string;
    subject: string;
    message: string;
    sendMessage: string;
    messageSent: string;
    composeAnother: string;
    sendEmailPrompt: string;
    directContact: string;
    responseTime: string;
    clippyTitle: string;
    clippySubtitle: string;
    clippyWelcome: string;
    clippyThinking: string;
    askClippyPlaceholder: string;
    quickPrompts: { label: string; query: string }[];
    shutdownTitle: string;
    shutdownPrompt: string;
    shutdownOption1: string;
    shutdownOption2: string;
    shutdownOption3: string;
    safeToTurnOff: string;
    rebootSystem: string;
  };
  desktopShortcuts: DesktopShortcut[];
  projects: Project[];
  projectCategories: { id: string; label: string }[];
  skillCategories: SkillCategory[];
  skillsTabs: {
    general: string;
    devices: string;
    performance: string;
    environment: string;
  };
  career: CareerExperience[];
  education: Education[];
  certifications: Certification[];
  aboutContent: string;
  terminal: {
    bootText: string;
    prompt: string;
    helpText: string;
    whoamiText: string;
    contactText: string;
    commandNotFound: string;
  };
  clippyKnowledge: ClippyKnowledgeItem[];
}

export const TRANSLATIONS: Record<Language, TranslationData> = {
  // ===================== BAHASA INDONESIA =====================
  id: {
    languageName: "Bahasa Indonesia",
    langCode: "id",
    flag: "🇮🇩",
    personal: {
      name: "Mirza Maulana",
      handle: "@mirza_maulana",
      title: "Senior Full-Stack Software Engineer",
      email: "email-belum-ditambahkan@example.com",
      location: "San Francisco, CA (Terbuka untuk Kerja Remote)",
      status: "Tersedia untuk Posisi Senior / Lead Engineer",
      bio: "Software engineer dengan pengalaman 7+ tahun dalam merancang aplikasi web modern performa tinggi, sistem terdistribusi mikroservis, dan arsitektur data skalabel. Berfokus pada kode yang bersih, type-safe, andal, dan ramah pengguna.",
      github: "https://github.com",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Second Edition v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (Workstation Mode)",
        memory: "32.0 GB RAM",
        graphics: "Integrated High-Resolution Display Adapter",
        systemType: "Sistem Komputer Arsitektur 64-bit",
      }
    },
    ui: {
      start: "Mulai",
      shutDown: "Matikan Komputer...",
      programs: "Program",
      documents: "Dokumen",
      settings: "Pengaturan",
      help: "Bantuan",
      run: "Jalankan...",
      ok: "OK",
      cancel: "Batal",
      apply: "Terapkan",
      ready: "Siap",
      address: "Alamat:",
      search: "Cari proyek atau teknologi...",
      properties: "Properti Proyek",
      viewSource: "Kode Sumber",
      launchDemo: "Buka Demo",
      printResume: "Cetak / Simpan PDF",
      copyEmail: "Salin Email",
      copied: "Email Disalin!",
      soundEnabled: "Suara: Aktif",
      soundDisabled: "Suara: Senyap",
      switchLanguage: "Pilih Bahasa",
      crtFilter: "Efek Layar CRT",
      recruiterFastPass: "⚡ RINGKASAN REKRUTER (1 HALAMAN)",
      featured: "Unggulan",
      highlights: "Sorotan Teknis Utama:",
      fullStackArch: "Arsitektur & Tumpukan Teknologi:",
      objectsFound: "Objek ditemukan",
      sendTransmission: "Kirim Pesan",
      yourName: "Nama Anda:",
      yourEmail: "Email Anda:",
      subject: "Subjek Pesan:",
      message: "Isi Pesan:",
      sendMessage: "Kirim Pesan",
      messageSent: "Pesan Berhasil Terkirim!",
      composeAnother: "Tulis Pesan Baru",
      sendEmailPrompt: "Aplikasi email Anda telah disiapkan dengan format pesan. Anda juga dapat mengirim email langsung ke:",
      directContact: "Kontak Langsung:",
      responseTime: "Respon dalam 24 Jam",
      clippyTitle: "Asisten Office 98 (Clippy)",
      clippySubtitle: "Asisten Portofolio Mirza Maulana",
      clippyWelcome: "Halo! Kelihatannya Anda sedang melihat portofolio Mirza Maulana. Ada yang bisa saya bantu? Misalnya membuka CV 1 halaman, melihat proyek unggulan, atau melihat keahlian teknis?",
      clippyThinking: "Clippy sedang memproses...",
      askClippyPlaceholder: "Tanyakan sesuatu tentang Mirza...",
      quickPrompts: [
        { label: "⚡ Buka CV Cepat", query: "Bisa lihat ringkasan CV Mirza?" },
        { label: "💼 Proyek Unggulan", query: "Apa saja proyek unggulan yang pernah dibuat?" },
        { label: "⚙️ Keahlian Teknis", query: "Apa teknologi dan keahlian utama Mirza?" },
        { label: "✉️ Hubungi Mirza", query: "Bagaimana cara menghubungi atau merekrut Mirza?" },
      ],
      shutdownTitle: "Matikan Windows 98",
      shutdownPrompt: "Apa yang ingin Anda lakukan pada komputer ini?",
      shutdownOption1: "Matikan komputer (Tampilkan layar daya aman)",
      shutdownOption2: "Mulai ulang (Restart sistem Windows 98)",
      shutdownOption3: "Mulai ulang dalam mode MS-DOS",
      safeToTurnOff: "Sekarang aman untuk mematikan komputer Anda.",
      rebootSystem: "Mulai Ulang Windows 98",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: 'CV_Ringkas.pdf',
        icon: 'file-text',
        badge: '1-HALAMAN',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: 'Ringkasan resume 1 halaman padat untuk rekruter & tim engineering'
      },
      {
        id: 'projects',
        title: 'Explorer_Proyek',
        icon: 'folder-git2',
        badge: '6 Proyek',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'Jelajahi aplikasi full-stack, sistem terdistribusi & open source'
      },
      {
        id: 'skills',
        title: 'Device_Manager.sys',
        icon: 'cpu',
        badge: 'Sistem OK',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: 'Status keahlian teknis, benchmark & tumpukan teknologi'
      },
      {
        id: 'terminal',
        title: 'Prompt_MS-DOS.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: 'Shell command line interaktif dengan perintah praktis'
      },
      {
        id: 'about',
        title: 'BACA_TentangSaya.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'Latar belakang karier, filosofi rekayasa & prinsip kerja'
      },
      {
        id: 'contact',
        title: 'Kirim_Email.exe',
        icon: 'mail',
        badge: 'Online',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: 'Hubungi Mirza untuk peluang kerja, konsultasi atau kolaborasi'
      },
      {
        id: 'media-player',
        title: 'Media_Player.exe',
        icon: 'disc',
        badge: 'Audio',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'Pemutar audio klasik dengan visualizer spektrum gelombang'
      }
    ],
    projectCategories: [
      { id: 'all', label: 'Semua Proyek' },
      { id: 'fullstack', label: 'Aplikasi Full-Stack' },
      { id: 'frontend', label: 'Frontend & UI' },
      { id: 'backend', label: 'Backend & Cloud' },
      { id: 'tools', label: 'Alat & CLI' },
      { id: 'opensource', label: 'Open Source' },
    ],
    projects: [
      {
        id: 'omniflow',
        title: 'OmniFlow - Platform Manajemen Tugas Real-Time',
        tagline: 'Aplikasi kolaborasi tim waktu-nyata dengan papan Kanban interaktif dan WebSockets',
        description: 'Platform manajemen alur kerja tim modern dengan sinkronisasi multi-pengguna instan via WebSocket. Dilengkapi drag-and-drop papan tugas, pembaruan optimistik UI, dan analitik produktivitas proyek.',
        category: 'fullstack',
        tags: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'TailwindCSS'],
        metrics: '⚡ <50ms Sinkronisasi Event | 4.9/5 Rating Pengguna',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.4.0',
        lastUpdated: 'Juli 2026',
        highlights: [
          'Sinkronisasi status kartu secara live tanpa konflik dengan operational transform sederhana',
          'Pembaruan UI optimistik dengan cache lokal otomatis saat koneksi offline',
          'Sistem perizinan berbasis peran (RBAC) aman dengan JWT dan HTTP-only cookies'
        ],
        architecture: 'React SPA di frontend dengan backend Node.js Fastify & PostgreSQL terindeks'
      },
      {
        id: 'hyperscale-commerce',
        title: 'HyperScale - Mesin E-Commerce Berkecepatan Tinggi',
        tagline: 'Sistem checkout transaksi terdistribusi berkapasitas 15.000+ pesanan/menit',
        description: 'Platform checkout e-commerce yang tahan kegagalan dengan latensi sub-100ms. Menghindari double-charge jaringan melalui kunci idempoten dan optimasi cache inventaris multi-tingkat.',
        category: 'backend',
        tags: ['Go (Golang)', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Docker'],
        metrics: '🛍️ Transaksi $12M+ Diproses | 99.99% Uptime',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v3.1.2',
        lastUpdated: 'Juni 2026',
        highlights: [
          'Kunci idempotensi terdistribusi mencegah pembayaran ganda pada koneksi tidak stabil',
          'Caching multi-tingkat Redis menghemat beban database relasional hingga 70%',
          'Pipeline pemrosesan antrean asinkron menggunakan worker pool Go yang hemat memori'
        ],
        architecture: 'Microservices Go di cloud container dengan frontend Next.js edge-rendered'
      },
      {
        id: 'devpulse',
        title: 'DevPulse - Analitik Kualitas Kode & Monorepo',
        tagline: 'CLI tool dan visualizer dependensi monorepo untuk mendeteksi bottleneck arsitektur',
        description: 'Perangkat lunak CLI dan dashboard web untuk membedah kode sumber, menemukan ketergantungan melingkar (circular dependencies), serta memberikan laporan ukuran bundle dan coverage pengujian.',
        category: 'tools',
        tags: ['TypeScript', 'Node.js', 'D3.js', 'React', 'Tree-sitter', 'Vite'],
        metrics: '📦 180k+ Unduhan npm | Digunakan oleh 60+ tim pengembang',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.8.0',
        lastUpdated: 'Mei 2026',
        highlights: [
          'Parsing AST kilat memetakan puluhan ribu berkas dalam hitungan detik',
          'Grafik interaktif D3.js dengan zoom topologi dan filter cabang dependensi',
          'Integrasi otomatis ke GitHub Actions untuk komentar PR otomatis'
        ]
      },
      {
        id: 'soundwave-studio',
        title: 'SoundWave - Synthesizer & Audio DSP Web',
        tagline: 'Studio sintesis audio interaktif 60 FPS menggunakan Web Audio API murni',
        description: 'Aplikasi eksperimen musik dan analisis suara berbasis browser. Memanfaatkan Web Audio API, osilator ganda, filter low-pass analog virtual, dan ekspor audio lossless WAV.',
        category: 'opensource',
        tags: ['Web Audio API', 'JavaScript', 'HTML5 Canvas', 'TailwindCSS'],
        metrics: '🎵 45k Pengguna Aktif Bulanan | 60 FPS Halus',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.0.1',
        lastUpdated: 'April 2026',
        highlights: [
          'Visualisasi spektrum frekuensi FFT real-time dengan rendering Canvas 60 FPS',
          'Dukungan input keyboard MIDI standar browser tanpa plugin tambahan',
          'Perekaman dan ekspor langsung ke format WAV tanpa dependensi server'
        ]
      },
      {
        id: 'cloudsentinel',
        title: 'CloudSentinel - Daemon Monitoring Server Ringan',
        tagline: 'Agent pengumpul metrik server berbobot rendah (<15MB RAM) untuk kluster server',
        description: 'Agen observabilitas server yang efisien, mengumpulkan metrik CPU, memori, disk I/O, dan latensi jaringan, kemudian mengekspornya ke Prometheus dan dashboard Grafana.',
        category: 'backend',
        tags: ['Go', 'Prometheus', 'Grafana', 'Docker', 'Linux/Nginx'],
        metrics: '📊 Penggunaan Memori <15MB | 50.000 metrik/detik',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.4.0',
        lastUpdated: 'Maret 2026',
        highlights: [
          'Footprint memori sangat minimal tanpa membebani server utama',
          'Pengiriman metrik streaming berlatensi rendah dengan protokol buffer ringkas',
          'Webhook notifikasi instan ke Slack, Telegram, dan Discord'
        ]
      },
      {
        id: 'safevault',
        title: 'SafeVault - Pengelola Kunci & Enkripsi Sisi Klien',
        tagline: 'Penyimpanan rahasia dan konfigurasi terenkripsi AES-GCM 256-bit di browser',
        description: 'Aplikasi pengelolaan variabel lingkungan dan kunci API tim yang aman. Enkripsi dan dekripsi dilakukan seluruhnya di browser pengguna sebelum disimpan ke cloud.',
        category: 'frontend',
        tags: ['TypeScript', 'Web Crypto API', 'React', 'TailwindCSS', 'IndexedDB'],
        metrics: '🔒 Enkripsi Zero-Knowledge Sisi Klien',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.2.0',
        lastUpdated: 'Februari 2026',
        highlights: [
          'Implementasi Web Crypto API standar industri (AES-GCM + PBKDF2)',
          'Fitur ekspor berkas .env terenkripsi sekali klik untuk tim pengembang',
          'Mode luring (offline-first) dengan sinkronisasi aman IndexedDB'
        ]
      }
    ],
    skillsTabs: {
      general: "Umum",
      devices: "Device Manager (Keahlian)",
      performance: "Tolok Ukur Performa",
      environment: "Variabel Lingkungan"
    },
    skillCategories: [
      {
        id: 'frontend',
        name: 'Display & UI Adapter (Frontend Engineering)',
        icon: 'monitor',
        driverVersion: 'v19.0.0 (React 19 & Modern Web)',
        status: 'Berfungsi Normal',
        skills: [
          { name: 'React 19, Next.js & TypeScript', level: 96, experience: '7+ thn', details: 'Server components, hooks kustom, optimasi render, type-safety ketat' },
          { name: 'Tailwind CSS, HTML5 & Desain Responsif', level: 95, experience: '6+ thn', details: 'Sistem desain modular, aksesibilitas WCAG, UI retro 98.css' },
          { name: 'Manajemen State (Zustand, TanStack Query, Redux)', level: 92, experience: '6+ thn', details: 'Pembaruan optimistik, sinkronisasi cache, offline storage' },
          { name: 'Grafis Web & Visualisasi (Canvas, D3.js, WebGL)', level: 85, experience: '4+ thn', details: 'Grafik interaktif, visualisasi data, efek spektrum audio' }
        ]
      },
      {
        id: 'backend',
        name: 'Chipset Motherboard (Backend & API Engineering)',
        icon: 'server',
        driverVersion: 'v20.0.0 (Sistem Terdistribusi)',
        status: 'Teroptimasi',
        skills: [
          { name: 'Node.js, Express & Fastify', level: 94, experience: '7+ thn', details: 'Arsitektur REST & GraphQL, stream API, asynchronous event loop' },
          { name: 'Go (Golang) & Python', level: 88, experience: '4+ thn', details: 'Mikroservis konkurensi tinggi, automasi script data, worker pool' },
          { name: 'PostgreSQL, Drizzle ORM & Prisma', level: 92, experience: '6+ thn', details: 'Optimasi query SQL, indexing, connection pooling, relasi kompleks' },
          { name: 'Redis Caching & Message Queues', level: 90, experience: '5+ thn', details: 'Pub/sub streaming, distributed locks, rate limiting' }
        ]
      },
      {
        id: 'devops',
        name: 'Network Interface Card (DevOps & Cloud)',
        icon: 'network',
        driverVersion: 'v4.10.0 (Cloud & Kontainer)',
        status: 'Berfungsi Normal',
        skills: [
          { name: 'Docker & Kubernetes', level: 90, experience: '5+ thn', details: 'Multi-stage builds, manajemen pod, konfigurasi ingress' },
          { name: 'Cloud Platform (AWS & Google Cloud)', level: 91, experience: '6+ thn', details: 'EC2/Cloud Run, S3, IAM Security, VPC networking' },
          { name: 'CI/CD Pipelines (GitHub Actions)', level: 93, experience: '6+ thn', details: 'Pengujian otomatis, zero-downtime deployment, automated linting' },
          { name: 'Monitoring & Logging (Prometheus, Grafana)', level: 86, experience: '4+ thn', details: 'Dashboard metrik real-time, pelacakan error, alerting' }
        ]
      },
      {
        id: 'tools',
        name: 'Storage & Peripheral Controller (Alat & Praktik)',
        icon: 'hard-drive',
        driverVersion: 'v2.40.0 (Git & Tooling)',
        status: 'Berfungsi Normal',
        skills: [
          { name: 'Git, GitHub & Arsitektur Monorepo', level: 95, experience: '7+ thn', details: 'Branching strategis, code review ketat, automasi release' },
          { name: 'Pengujian Otomatis (Jest, Vitest, Playwright)', level: 90, experience: '5+ thn', details: 'Unit testing, integration testing, end-to-end regression' },
          { name: 'Arsitektur Kode Bersih & Pola Desain', level: 94, experience: '7+ thn', details: 'SOLID principles, hexagonal architecture, domain-driven design' }
        ]
      }
    ],
    career: [
      {
        period: '2023 - Sekarang',
        role: 'Senior Full-Stack Software Engineer',
        company: 'NovaCloud Solutions',
        location: 'San Francisco, CA (Remote)',
        type: 'Penuh Waktu',
        achievements: [
          'Merancang dan membangun dashboard analitik berkapasitas 80.000+ pengguna harian, memangkas waktu pemuatan data dari 3.2 detik menjadi 450 milidetik',
          'Mengembangkan tumpukan mikroservis Go dan PostgreSQL dengan caching multi-tier Redis untuk transaksi bernilai tinggi',
          'Membimbing 6 engineer junior dan menengah dalam penerapan arsitektur TypeScript type-safe dan pengujian otomatis'
        ],
        technologies: ['React 19', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
      },
      {
        period: '2021 - 2023',
        role: 'Full-Stack Software Engineer',
        company: 'Apex Digital Systems',
        location: 'Austin, TX / Remote',
        type: 'Penuh Waktu',
        achievements: [
          'Memimpin migrasi frontend monolitik ke React & Next.js, meningkatkan skor performa Lighthouse dari 52 ke 98',
          'Membangun modul rekonsiliasi pembayaran Stripe otomatis yang memproses volume transaksi lebih dari $20M per tahun',
          'Menghemat biaya infrastruktur cloud AWS sebesar 24% melalui konsolidasi kontainer dan serverless edge caching'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe API', 'Docker']
      },
      {
        period: '2019 - 2021',
        role: 'Software Developer',
        company: 'Vanguard Web Studio',
        location: 'San Jose, CA',
        type: 'Penuh Waktu',
        achievements: [
          'Mengembangkan 12+ aplikasi web responsif untuk klien enterprise dengan integrasi CMS dan API REST',
          'Membangun library komponen internal yang mempercepat waktu rilis fitur baru hingga 35% di seluruh tim'
        ],
        technologies: ['JavaScript', 'React', 'Node.js', 'Express', 'TailwindCSS', 'PostgreSQL']
      }
    ],
    education: [
      {
        degree: 'Sarjana Ilmu Komputer (B.S. in Computer Science)',
        institution: 'University of California, Berkeley',
        period: '2015 - 2019',
        details: 'Lulus dengan predikat Magna Cum Laude (IPK 3.90/4.00). Fokus pada Sistem Terdistribusi, Algoritma, dan Rekayasa Perangkat Lunak.'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        year: '2024',
        badgeId: 'AWS-SAA-84920'
      },
      {
        name: 'Google Cloud Certified Professional Cloud Developer',
        issuer: 'Google Cloud',
        year: '2023',
        badgeId: 'GCP-PCD-19384'
      }
    ],
    aboutContent: `===================================================================
BACA_TentangSaya.txt - Kisah Karier & Rekayasa Mirza Maulana
Terakhir Diperbarui: Agustus 2026 | Format: Windows Notepad 98
===================================================================

Halo! Nama saya Mirza Maulana, seorang Senior Full-Stack Software Engineer yang berdomisili di San Francisco, California.

[ AWAL MULA PERJALANAN ]
Saya pertama kali belajar pemrograman di depan komputer Windows 98 dengan monitor tabung CRT krem. Dari mengutak-atik tag HTML sederhana dan menulis skrip logika, saya jatuh cinta pada dunia rekayasa perangkat lunak dan arsitektur sistem.

Selama 7+ tahun berkarier profesional, saya terus memegang antusiasme tersebut untuk membangun produk web modern yang tangguh, cepat, dan mudah digunakan oleh banyak orang.

[ TIGA PRINSIP UTAMA SAYA ]
1. Performa Adalah Fitur Utama:
   Aplikasi yang lambat merusak kenyamanan pengguna. Saya selalu mengoptimalkan jalur kritis dari respons API hingga rendering UI sisi klien.

2. Kode yang Bersih dan Mudah Dirawat:
   Saya mengutamakan TypeScript yang type-safe, arsitektur modular yang jelas, dan pengujian otomatis agar kode tetap stabil saat tim bertumbuh.

3. Komunikasi & Kolaborasi:
   Perangkat lunak yang hebat dibangun oleh tim yang berkomunikasi dengan baik. Saya terbiasa bekerja dengan tim lintas fungsi, product manager, dan desainer.

[ APA YANG SAYA CARI ]
Saya terbuka untuk:
- Posisi Senior / Lead Full-Stack Software Engineer
- Peran Frontend Specialist (React / Next.js / TypeScript)
- Proyek konsultasi arsitektur cloud & skalabilitas sistem

Silakan jelajahi aplikasi di desktop ini, lihat CV ringkas 1 halaman, atau kirimkan email langsung untuk berdiskusi!

Kontak Email: email-belum-ditambahkan@example.com
GitHub: https://github.com
LinkedIn: https://www.linkedin.com/in/mirza-maulana-506717391/
`,
    terminal: {
      bootText: `Microsoft(R) Windows 98 Second Edition
(C)Copyright Microsoft Corp 1981-1998. Portofolio Mirza Maulana.

Ketik 'help' untuk daftar perintah yang tersedia.
Ketik 'fastcv' untuk membuka ringkasan CV rekruter.
Ketik 'projects' untuk melihat daftar proyek.`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `PERINTAH YANG TERSEDIA:
-----------------------------------------------------------
  help         - Menampilkan bantuan dan daftar perintah
  fastcv       - Membuka jendela CV Ringkas 1 Halaman
  projects     - Membuka Windows Explorer Proyek
  skills       - Membuka Device Manager (Keahlian)
  whoami       - Menampilkan ringkasan profil pengembang
  contact      - Menampilkan informasi kontak dan tautan
  clear / cls  - Membersihkan layar terminal
  date         - Menampilkan waktu sistem saat ini
  cat <file>   - Membaca file (contoh: 'cat resume.txt')
  shutdown     - Membuka dialog matikan komputer
-----------------------------------------------------------`,
      whoamiText: `PROFIL PENGEMBANG: Mirza Maulana
JABATAN: Senior Full-Stack Software Engineer (Pengalaman 7+ Tahun)
SPESIALISASI: React 19, TypeScript, Node.js, Go, PostgreSQL, AWS/Cloud
LOKASI: San Francisco, CA (Terbuka untuk Remote Worldwide)
PRINSIP: "Bangun perangkat lunak yang cepat, andal, dan memecahkan masalah nyata."`,
      contactText: `INFORMASI KONTAK:
-----------------------------------------------------------
✉️  Email:     email-belum-ditambahkan@example.com
💼  LinkedIn:  www.linkedin.com/in/mirza-maulana-506717391
🐙  GitHub:    github.com/mirzatiji87-source
📍  Lokasi:    San Francisco, CA (Remote Friendly)
-----------------------------------------------------------
Tips: Ketik 'fastcv' untuk membuka CV siap cetak!`,
      commandNotFound: "Perintah tidak dikenali: '{cmd}'. Ketik 'help' untuk daftar perintah."
    },
    clippyKnowledge: [
      {
        keywords: ['rekrut', 'hire', 'gaji', 'kerja', 'posisi', 'lowongan', 'tersedia', 'kontrak'],
        response: "Kelihatannya Anda tertarik merekrut Mirza Maulana! Mirza saat ini terbuka untuk posisi Senior/Lead Full-Stack Engineer (Remote atau Hybrid). Apakah Anda ingin saya membuka jendela CV 1 Halaman atau menampilkan kontak?"
      },
      {
        keywords: ['proyek', 'portofolio', 'aplikasi', 'repo', 'karya', 'project'],
        response: "Mirza telah membangun berbagai aplikasi produksi, di antaranya platform kolaborasi real-time OmniFlow dan mesin e-commerce berkecepatan tinggi HyperScale. Mau saya bukakan Explorer Proyek?"
      },
      {
        keywords: ['keahlian', 'skill', 'teknologi', 'stack', 'react', 'typescript', 'golang', 'node', 'database'],
        response: "Keahlian utama Mirza mencakup React 19, TypeScript, Next.js, Node.js, Go (Golang), PostgreSQL, Redis, dan Docker/Kubernetes. Anda dapat melihat detail lengkapnya di Device Manager!"
      },
      {
        keywords: ['kontak', 'email', 'hubungi', 'telepon', 'pesan', 'linkedin'],
        response: "Anda dapat menghubungi Mirza langsung melalui email di email-belum-ditambahkan@example.com atau melalui LinkedIn. Mirza membalas pesan dalam 24 jam!"
      },
      {
        keywords: ['pengalaman', 'tahun', 'sejarah', 'kantor', 'karier', 'kuliah'],
        response: "Mirza memiliki pengalaman rekayasa perangkat lunak selama 7+ tahun, termasuk memimpin tim full-stack di NovaCloud dan Apex Digital. Mirza adalah lulusan Ilmu Komputer dari UC Berkeley (Magna Cum Laude)."
      },
      {
        keywords: ['halo', 'hai', 'hei', 'siapa kamu', 'bantuan'],
        response: "Halo! Saya Clippy, asisten Windows 98 untuk portofolio Mirza Maulana. Saya siap membantu Anda menemukan resume, proyek, keahlian teknis, atau informasi kontak Mirza!"
      }
    ]
  },

  // ===================== ENGLISH =====================
  en: {
    languageName: "English",
    langCode: "en",
    flag: "🇺🇸",
    personal: {
      name: "Mirza Maulana",
      handle: "@mirza_maulana",
      title: "Senior Full-Stack Software Engineer",
      email: "email-belum-ditambahkan@example.com",
      location: "San Francisco, CA (Open to Worldwide Remote)",
      status: "Available for Senior / Lead Full-Stack Roles",
      bio: "Software engineer with 7+ years of experience building high-performance web applications, scalable distributed backend services, and clean data architectures. Dedicated to type-safe, maintainable, and human-centric software.",
      github: "https://github.com",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Second Edition v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (Workstation Mode)",
        memory: "32.0 GB RAM",
        graphics: "Integrated High-Resolution Display Adapter",
        systemType: "64-bit Architecture Computer System",
      }
    },
    ui: {
      start: "Start",
      shutDown: "Shut Down...",
      programs: "Programs",
      documents: "Documents",
      settings: "Settings",
      help: "Help",
      run: "Run...",
      ok: "OK",
      cancel: "Cancel",
      apply: "Apply",
      ready: "Ready",
      address: "Address:",
      search: "Search projects or tags...",
      properties: "Project Properties",
      viewSource: "Source Code",
      launchDemo: "Launch Demo",
      printResume: "Print / Save PDF",
      copyEmail: "Copy Email",
      copied: "Copied Email!",
      soundEnabled: "Sound: On",
      soundDisabled: "Sound: Muted",
      switchLanguage: "Select Language",
      crtFilter: "CRT Screen Effect",
      recruiterFastPass: "⚡ RECRUITER 1-PAGE SUMMARY",
      featured: "Featured",
      highlights: "Key Technical Highlights:",
      fullStackArch: "Full-Stack Architecture:",
      objectsFound: "Object(s) found",
      sendTransmission: "Send Message",
      yourName: "Your Name:",
      yourEmail: "Your Email:",
      subject: "Subject:",
      message: "Message Body:",
      sendMessage: "Send Message",
      messageSent: "Transmission Ready!",
      composeAnother: "Compose Another",
      sendEmailPrompt: "Your default email client has been prepared with this message. You can also reach out directly to:",
      directContact: "Direct Inbox:",
      responseTime: "24h Turnaround",
      clippyTitle: "Office 98 Assistant (Clippy)",
      clippySubtitle: "Mirza Maulana's Portfolio Helper",
      clippyWelcome: "Hi there! It looks like you're browsing Mirza Maulana's portfolio. Can I help you find his 1-page resume, explore featured projects, or check his technical skills?",
      clippyThinking: "Clippy is thinking...",
      askClippyPlaceholder: "Ask Clippy anything about Mirza...",
      quickPrompts: [
        { label: "⚡ Fast Resume", query: "Can I see Mirza's 1-page resume?" },
        { label: "💼 Top Projects", query: "Show me his top featured projects" },
        { label: "⚙️ Core Skills", query: "What are his core technical skills?" },
        { label: "✉️ Hire / Contact", query: "How do I contact or hire Mirza?" },
      ],
      shutdownTitle: "Shut Down Windows 98",
      shutdownPrompt: "What would you like the computer to do?",
      shutdownOption1: "Shut down (Safe power off screen)",
      shutdownOption2: "Restart (Reboot Windows 98 session)",
      shutdownOption3: "Restart in MS-DOS mode",
      safeToTurnOff: "It is now safe to turn off your computer.",
      rebootSystem: "Reboot Windows 98",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: 'Fast_CV.pdf',
        icon: 'file-text',
        badge: '1-PAGE',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: 'Direct 1-page resume optimized for recruiters & engineering leads'
      },
      {
        id: 'projects',
        title: 'Projects_Explorer',
        icon: 'folder-git2',
        badge: '6 Repos',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'Explore full-stack web applications, tools & open source'
      },
      {
        id: 'skills',
        title: 'Device_Manager.sys',
        icon: 'cpu',
        badge: 'System OK',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: 'View technical stacks, benchmarks & hardware device status'
      },
      {
        id: 'terminal',
        title: 'MS-DOS_Prompt.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: 'Interactive command line shell with practical developer utilities'
      },
      {
        id: 'about',
        title: 'README_AboutMe.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'Career background, engineering philosophy and principles'
      },
      {
        id: 'contact',
        title: 'Mail_Composer.exe',
        icon: 'mail',
        badge: 'Online',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: 'Get in touch for engineering roles, consulting, or tech chats'
      },
      {
        id: 'media-player',
        title: 'Media_Player.exe',
        icon: 'disc',
        badge: 'Audio',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'Classic audio player with real-time waveform spectrum visualizer'
      }
    ],
    projectCategories: [
      { id: 'all', label: 'All Projects' },
      { id: 'fullstack', label: 'Full-Stack Apps' },
      { id: 'frontend', label: 'Frontend & UI' },
      { id: 'backend', label: 'Backend & Cloud' },
      { id: 'tools', label: 'Developer Tools' },
      { id: 'opensource', label: 'Open Source' },
    ],
    projects: [
      {
        id: 'omniflow',
        title: 'OmniFlow - Real-Time Collaboration & Tasks',
        tagline: 'Team collaboration workspace with real-time Kanban boards and WebSockets',
        description: 'A modern workflow management platform featuring instant multi-user board synchronization via WebSockets, optimistic UI updates, drag-and-drop task pipelines, and project telemetry.',
        category: 'fullstack',
        tags: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'TailwindCSS'],
        metrics: '⚡ <50ms Event Sync | 4.9/5 User Rating',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.4.0',
        lastUpdated: 'July 2026',
        highlights: [
          'Conflict-free live card movements using lightweight operational state sync',
          'Instant optimistic UI updates with automatic local caching for offline tolerance',
          'Role-based access control (RBAC) with secure JWT and HTTP-only cookies'
        ],
        architecture: 'React SPA on frontend with Node.js Fastify backend and indexed PostgreSQL'
      },
      {
        id: 'hyperscale-commerce',
        title: 'HyperScale - High-Throughput E-Commerce Engine',
        tagline: 'Distributed checkout platform handling 15,000+ orders/minute reliably',
        description: 'Fault-tolerant distributed transactional checkout platform with sub-100ms response times. Prevents double-charging under unstable networks using idempotent keys and multi-level caching.',
        category: 'backend',
        tags: ['Go (Golang)', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Docker'],
        metrics: '🛍️ $12M+ Processed Volume | 99.99% Uptime',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v3.1.2',
        lastUpdated: 'June 2026',
        highlights: [
          'Distributed idempotency keys preventing duplicate payments during network drops',
          'Multi-tier Redis caching reducing relational database load by over 70%',
          'Asynchronous queue processing pipeline utilizing memory-efficient Go worker pools'
        ],
        architecture: 'Go microservices in containerized cloud with Next.js edge frontend'
      },
      {
        id: 'devpulse',
        title: 'DevPulse - Monorepo & Codebase Radiography',
        tagline: 'CLI & dashboard visualizer detecting circular dependencies and code hotspots',
        description: 'Developer tooling and web dashboard that inspects large repositories to pinpoint architectural bottlenecks, circular dependencies, bundle size growth, and test coverage gaps.',
        category: 'tools',
        tags: ['TypeScript', 'Node.js', 'D3.js', 'React', 'Tree-sitter', 'Vite'],
        metrics: '📦 180k+ npm Downloads | Used by 60+ engineering teams',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.8.0',
        lastUpdated: 'May 2026',
        highlights: [
          'Lightning-fast AST parsing across tens of thousands of source files in seconds',
          'Interactive D3.js force-directed graph with topological zoom and branch filters',
          'Automated GitHub Actions integration for automated structural PR comments'
        ]
      },
      {
        id: 'soundwave-studio',
        title: 'SoundWave - Browser DSP Audio Synthesizer',
        tagline: 'Interactive 60 FPS audio synthesis studio built with pure Web Audio API',
        description: 'Collaborative audio experimentation and sound visualization workspace utilizing Web Audio API nodes, dual oscillators, virtual analog filters, and lossless WAV export.',
        category: 'opensource',
        tags: ['Web Audio API', 'JavaScript', 'HTML5 Canvas', 'TailwindCSS'],
        metrics: '🎵 45k Monthly Active Users | 60 FPS Native',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.0.1',
        lastUpdated: 'April 2026',
        highlights: [
          'Real-time FFT frequency spectrum analysis rendered at 60 FPS on HTML5 Canvas',
          'Standard browser Web MIDI keyboard input integration with zero latency',
          'Direct client-side recording and lossless WAV export without server roundtrips'
        ]
      },
      {
        id: 'cloudsentinel',
        title: 'CloudSentinel - Ultra-Lightweight Metric Daemon',
        tagline: 'Resource-efficient server monitoring agent (<15MB RAM) for container clusters',
        description: 'Zero-overhead observability daemon written in Go, streaming CPU, memory, disk I/O, and network latency metrics to Prometheus collectors and Grafana dashboards.',
        category: 'backend',
        tags: ['Go', 'Prometheus', 'Grafana', 'Docker', 'Linux/Nginx'],
        metrics: '📊 <15MB Memory Footprint | 50k metrics/sec',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.4.0',
        lastUpdated: 'March 2026',
        highlights: [
          'Minimal memory footprint that avoids competing with primary workload containers',
          'Low-latency metric streaming using compact protocol buffers',
          'Instant alert webhook dispatchers for Slack, Telegram, and Discord'
        ]
      },
      {
        id: 'safevault',
        title: 'SafeVault - Client-Side Encrypted Secrets Manager',
        tagline: 'AES-GCM 256-bit zero-knowledge credential and environment variable vault',
        description: 'Secure browser application for managing team environment variables and secrets. All cryptographic operations occur on the client before saving to cloud storage.',
        category: 'frontend',
        tags: ['TypeScript', 'Web Crypto API', 'React', 'TailwindCSS', 'IndexedDB'],
        metrics: '🔒 Zero-Knowledge Client-Side Encryption',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.2.0',
        lastUpdated: 'February 2026',
        highlights: [
          'Industry-standard Web Crypto API implementation (AES-GCM + PBKDF2)',
          'One-click encrypted .env export feature for engineering teams',
          'Offline-first architecture with secure IndexedDB local caching'
        ]
      }
    ],
    skillsTabs: {
      general: "General",
      devices: "Device Manager (Skills)",
      performance: "Performance Benchmarks",
      environment: "Environment Variables"
    },
    skillCategories: [
      {
        id: 'frontend',
        name: 'Display & UI Adapter (Frontend Engineering)',
        icon: 'monitor',
        driverVersion: 'v19.0.0 (React 19 & Modern Web)',
        status: 'Working Properly',
        skills: [
          { name: 'React 19, Next.js & TypeScript', level: 96, experience: '7+ yrs', details: 'Server components, custom hooks, render optimization, strict type safety' },
          { name: 'Tailwind CSS, HTML5 & Responsive Design', level: 95, experience: '6+ yrs', details: 'Modular design systems, WCAG accessibility, authentic retro 98.css' },
          { name: 'State Management (Zustand, TanStack Query, Redux)', level: 92, experience: '6+ yrs', details: 'Optimistic updates, cache synchronization, offline storage' },
          { name: 'Web Graphics & Visualization (Canvas, D3.js, WebGL)', level: 85, experience: '4+ yrs', details: 'Interactive graphs, data visualization, audio spectrum effects' }
        ]
      },
      {
        id: 'backend',
        name: 'Motherboard Chipset (Backend & API Engineering)',
        icon: 'server',
        driverVersion: 'v20.0.0 (Distributed Systems)',
        status: 'Optimized',
        skills: [
          { name: 'Node.js, Express & Fastify', level: 94, experience: '7+ yrs', details: 'REST & GraphQL architectures, streaming APIs, async event loop tuning' },
          { name: 'Go (Golang) & Python', level: 88, experience: '4+ yrs', details: 'High-concurrency microservices, data scripting, goroutine worker pools' },
          { name: 'PostgreSQL, Drizzle ORM & Prisma', level: 92, experience: '6+ yrs', details: 'SQL query optimization, indexing strategies, connection pooling' },
          { name: 'Redis Caching & Message Queues', level: 90, experience: '5+ yrs', details: 'Pub/sub streaming, distributed locks, rate limiting mechanics' }
        ]
      },
      {
        id: 'devops',
        name: 'Network Interface Card (DevOps & Cloud)',
        icon: 'network',
        driverVersion: 'v4.10.0 (Cloud & Containers)',
        status: 'Working Properly',
        skills: [
          { name: 'Docker & Kubernetes', level: 90, experience: '5+ yrs', details: 'Multi-stage builds, pod management, ingress controller setup' },
          { name: 'Cloud Platforms (AWS & Google Cloud)', level: 91, experience: '6+ yrs', details: 'EC2/Cloud Run, S3, IAM security policies, VPC networking' },
          { name: 'CI/CD Pipelines (GitHub Actions)', level: 93, experience: '6+ yrs', details: 'Automated test matrices, zero-downtime rollouts, linting workflows' },
          { name: 'Monitoring & Logging (Prometheus, Grafana)', level: 86, experience: '4+ yrs', details: 'Real-time telemetry dashboards, error tracking, alerting alerts' }
        ]
      },
      {
        id: 'tools',
        name: 'Storage & Peripheral Controller (Tools & Practices)',
        icon: 'hard-drive',
        driverVersion: 'v2.40.0 (Git & Tooling)',
        status: 'Working Properly',
        skills: [
          { name: 'Git, GitHub & Monorepo Workflows', level: 95, experience: '7+ yrs', details: 'Strategic branching, rigorous code reviews, automated releases' },
          { name: 'Automated Testing (Jest, Vitest, Playwright)', level: 90, experience: '5+ yrs', details: 'Unit testing, integration testing, end-to-end regression suites' },
          { name: 'Clean Code Architecture & Design Patterns', level: 94, experience: '7+ yrs', details: 'SOLID principles, hexagonal architecture, domain-driven design' }
        ]
      }
    ],
    career: [
      {
        period: '2023 - Present',
        role: 'Senior Full-Stack Software Engineer',
        company: 'NovaCloud Solutions',
        location: 'San Francisco, CA (Remote)',
        type: 'Full-time',
        achievements: [
          'Architected and delivered an enterprise analytics dashboard serving 80,000+ daily engineers, reducing initial load latency from 3.2s to 450ms',
          'Developed robust Go and PostgreSQL microservices with multi-tier Redis caching to handle high-value financial data operations',
          'Mentored 6 junior and mid-level engineers in TypeScript best practices, code review standards, and automated test patterns'
        ],
        technologies: ['React 19', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
      },
      {
        period: '2021 - 2023',
        role: 'Full-Stack Software Engineer',
        company: 'Apex Digital Systems',
        location: 'Austin, TX / Remote',
        type: 'Full-time',
        achievements: [
          'Led frontend modernization from legacy monolith to React & Next.js, elevating Google Lighthouse score from 52 to 98',
          'Implemented automated Stripe transactional settlement workflows processing over $20M annually with zero reconciliation mismatches',
          'Reduced monthly AWS infrastructure expenditure by 24% through container consolidation and serverless edge caching'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe API', 'Docker']
      },
      {
        period: '2019 - 2021',
        role: 'Software Developer',
        company: 'Vanguard Web Studio',
        location: 'San Jose, CA',
        type: 'Full-time',
        achievements: [
          'Developed 12+ responsive client web applications with custom headless CMS and REST API integrations',
          'Built internal UI component library adopted across product squads, cutting time-to-market for new features by 35%'
        ],
        technologies: ['JavaScript', 'React', 'Node.js', 'Express', 'TailwindCSS', 'PostgreSQL']
      }
    ],
    education: [
      {
        degree: 'B.S. in Computer Science',
        institution: 'University of California, Berkeley',
        period: '2015 - 2019',
        details: 'Graduated Magna Cum Laude (GPA 3.90/4.00). Specialization in Distributed Systems, Algorithms, and Software Architecture.'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        year: '2024',
        badgeId: 'AWS-SAA-84920'
      },
      {
        name: 'Google Cloud Certified Professional Cloud Developer',
        issuer: 'Google Cloud',
        year: '2023',
        badgeId: 'GCP-PCD-19384'
      }
    ],
    aboutContent: `===================================================================
README_AboutMe.txt - The Story of Mirza Maulana
Last Modified: August 2026 | Format: Windows Notepad 98
===================================================================

Hi! I'm Mirza Maulana, a Senior Full-Stack Software Engineer based in San Francisco, California.

[ ORIGIN STORY ]
I wrote my first lines of code on an ivory-white Windows 98 PC with a chunky CRT monitor. From inspecting HTML page sources and building simple logic scripts, I developed a lifelong passion for high-speed computing and software engineering.

Over the past 7+ years in the software industry, I've channeled that curiosity into building modern, reliable, and delightful web applications that scale gracefully.

[ THREE CORE PRINCIPLES ]
1. Performance is the Primary Feature:
   Nothing diminishes user trust faster than latency. I optimize the critical path from backend queries to client-side renders.

2. Maintainable & Type-Safe Architecture:
   I prioritize clean TypeScript types, modular separation of concerns, and automated testing so code remains resilient as teams grow.

3. Clear Communication:
   Great software is built through collaboration. I pride myself on clear communication across product, design, and engineering teams.

[ WHAT I'M LOOKING FOR ]
I am currently open to:
- Senior / Lead Full-Stack Software Engineering roles
- Senior Frontend Engineering (React / Next.js / TypeScript)
- Scalable cloud systems and web performance consulting

Feel free to explore the desktop icons, check out the 1-page Fast CV, or reach out directly by email!

Email: email-belum-ditambahkan@example.com
GitHub: https://github.com
LinkedIn: https://www.linkedin.com/in/mirza-maulana-506717391/
`,
    terminal: {
      bootText: `Microsoft(R) Windows 98 Second Edition
(C)Copyright Microsoft Corp 1981-1998. Mirza Maulana Portfolio.

Type 'help' to display available commands.
Type 'fastcv' to view recruiter 1-page resume.
Type 'projects' to browse software repositories.`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `AVAILABLE COMMANDS:
-----------------------------------------------------------
  help         - Display this help reference
  fastcv       - Open high-speed 1-page Recruiter Resume
  projects     - Open Projects Explorer window
  skills       - Open Device Manager (Skills & Hardware)
  whoami       - Display developer summary and core philosophy
  contact      - Display email and professional links
  clear / cls  - Clear terminal screen buffer
  date         - Print current system timestamp
  cat <file>   - Read file (e.g. 'cat resume.txt')
  shutdown     - Open system shutdown dialog
-----------------------------------------------------------`,
      whoamiText: `USER PROFILE: Mirza Maulana
ROLE: Senior Full-Stack Software Engineer (7+ Years Experience)
STACK: React 19, TypeScript, Node.js, Go, PostgreSQL, Redis, AWS
LOCATION: San Francisco, CA (Open to Remote Worldwide)
PHILOSOPHY: "Build software that feels instant, runs reliably, and solves real problems."`,
      contactText: `CONTACT CHANNELS:
-----------------------------------------------------------
✉️  Email:     email-belum-ditambahkan@example.com
💼  LinkedIn:  www.linkedin.com/in/mirza-maulana-506717391
🐙  GitHub:    github.com/mirzatiji87-source
📍  Location:  San Francisco, CA (Remote Friendly)
-----------------------------------------------------------
Tip: Type 'fastcv' to view & print the 1-page PDF resume!`,
      commandNotFound: "Bad command or file name: '{cmd}'. Type 'help' for command list."
    },
    clippyKnowledge: [
      {
        keywords: ['hire', 'recruit', 'job', 'salary', 'rate', 'available', 'contract', 'full-time', 'position'],
        response: "It looks like you're looking to hire Mirza! Mirza is currently open to Senior/Lead Full-Stack or Frontend roles (Remote or Hybrid). Would you like me to open the Fast CV window or show contact details?"
      },
      {
        keywords: ['project', 'work', 'portfolio', 'built', 'app', 'repo', 'github'],
        response: "Mirza has built several production systems including the OmniFlow real-time task platform and the HyperScale e-commerce engine. Would you like me to open the Projects Explorer?"
      },
      {
        keywords: ['skill', 'stack', 'tech', 'react', 'typescript', 'golang', 'node', 'database', 'postgres'],
        response: "Mirza's core technical stack includes React 19, TypeScript, Next.js, Node.js, Go, PostgreSQL, Redis, and Docker/Kubernetes. Check out the Device Manager for in-depth breakdown!"
      },
      {
        keywords: ['contact', 'email', 'phone', 'reach', 'linkedin', 'message'],
        response: "You can reach Mirza directly at email-belum-ditambahkan@example.com or via LinkedIn at www.linkedin.com/in/mirza-maulana-506717391. Quick response guaranteed within 24 hours!"
      },
      {
        keywords: ['experience', 'years', 'history', 'company', 'background', 'education'],
        response: "Mirza has 7+ years of professional software engineering experience, including senior roles at NovaCloud and Apex Digital. Graduated Magna Cum Laude from UC Berkeley CS."
      },
      {
        keywords: ['hello', 'hi', 'hey', 'who are you', 'help'],
        response: "Hi there! I'm Clippy, your Windows 98 desktop assistant for Mirza Maulana's portfolio. I can help you find his resume, browse his projects, or check his technical skills!"
      }
    ]
  },

  // ===================== ESPAÑOL =====================
  es: {
    languageName: "Español",
    langCode: "es",
    flag: "🇪🇸",
    personal: {
      name: "Mirza Maulana",
      handle: "@mirza_maulana",
      title: "Ingeniero de Software Full-Stack Senior",
      email: "email-belum-ditambahkan@example.com",
      location: "San Francisco, CA (Disponible para Trabajo Remoto)",
      status: "Disponible para Roles Senior / Líder Técnico",
      bio: "Ingeniero de software con más de 7 años de experiencia construyendo aplicaciones web modernas de alto rendimiento, microservicios escalables y arquitecturas de datos seguras. Comprometido con código tipado, robusto y centrado en las personas.",
      github: "https://github.com",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Segunda Edición v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (Modo Estación de Trabajo)",
        memory: "32.0 GB RAM",
        graphics: "Adaptador de Pantalla de Alta Resolución Integrado",
        systemType: "Sistema de Computación con Arquitectura de 64 bits",
      }
    },
    ui: {
      start: "Inicio",
      shutDown: "Apagar el sistema...",
      programs: "Programas",
      documents: "Documentos",
      settings: "Configuración",
      help: "Ayuda",
      run: "Ejecutar...",
      ok: "Aceptar",
      cancel: "Cancelar",
      apply: "Aplicar",
      ready: "Listo",
      address: "Dirección:",
      search: "Buscar proyectos o tecnologías...",
      properties: "Propiedades del Proyecto",
      viewSource: "Código Fuente",
      launchDemo: "Ver Demo",
      printResume: "Imprimir / Guardar PDF",
      copyEmail: "Copiar Correo",
      copied: "¡Correo Copiado!",
      soundEnabled: "Sonido: Activado",
      soundDisabled: "Sonido: Silenciado",
      switchLanguage: "Cambiar Idioma",
      crtFilter: "Efecto Monitor CRT",
      recruiterFastPass: "⚡ RESUMEN PARA RECLUTADORES (1 PÁGINA)",
      featured: "Destacado",
      highlights: "Puntos Clave de Ingeniería:",
      fullStackArch: "Arquitectura y Tecnologías:",
      objectsFound: "Objeto(s) encontrado(s)",
      sendTransmission: "Enviar Mensaje",
      yourName: "Tu Nombre:",
      yourEmail: "Tu Correo Electrónico:",
      subject: "Asunto:",
      message: "Mensaje:",
      sendMessage: "Enviar Mensaje",
      messageSent: "¡Mensaje Preparado con Éxito!",
      composeAnother: "Escribir Otro Mensaje",
      sendEmailPrompt: "Tu cliente de correo se ha preparado con este mensaje. También puedes escribir directamente a:",
      directContact: "Bandeja Directa:",
      responseTime: "Respuesta en 24 Horas",
      clippyTitle: "Asistente de Office 98 (Clippy)",
      clippySubtitle: "Asistente del Portafolio de Mirza Maulana",
      clippyWelcome: "¡Hola! Parece que estás explorando el portafolio de Mirza Maulana. ¿Te gustaría que te ayude a ver su currículum de 1 página, sus proyectos principales o sus habilidades técnicas?",
      clippyThinking: "Clippy está procesando...",
      askClippyPlaceholder: "Pregúntale a Clippy sobre Mirza...",
      quickPrompts: [
        { label: "⚡ Ver Currículum", query: "¿Puedo ver el currículum de 1 página de Mirza?" },
        { label: "💼 Proyectos Clave", query: "¿Cuáles son sus proyectos más destacados?" },
        { label: "⚙️ Habilidades", query: "¿Cuáles son sus principales tecnologías y habilidades?" },
        { label: "✉️ Contactar", query: "¿Cómo puedo contactar o contratar a Mirza?" },
      ],
      shutdownTitle: "Apagar Windows 98",
      shutdownPrompt: "¿Qué desea que haga el equipo?",
      shutdownOption1: "Apagar el equipo (Pantalla de apagado seguro)",
      shutdownOption2: "Reiniciar la sesión de Windows 98",
      shutdownOption3: "Reiniciar en modo MS-DOS",
      safeToTurnOff: "Ahora puede apagar el equipo con seguridad.",
      rebootSystem: "Reiniciar Windows 98",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: 'CV_Resumen.pdf',
        icon: 'file-text',
        badge: '1-PÁGINA',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: 'Currículum directo de 1 página optimizado para reclutadores y líderes'
      },
      {
        id: 'projects',
        title: 'Explorador_Proyectos',
        icon: 'folder-git2',
        badge: '6 Repos',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'Explora aplicaciones full-stack, herramientas y código abierto'
      },
      {
        id: 'skills',
        title: 'Adm_Dispositivos.sys',
        icon: 'cpu',
        badge: 'Sistema OK',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: 'Consulta habilidades técnicas, benchmarks y estado de hardware'
      },
      {
        id: 'terminal',
        title: 'Simbolo_MS-DOS.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: 'Consola interactiva de comandos con utilidades prácticas'
      },
      {
        id: 'about',
        title: 'LEEME_SobreMi.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'Trayectoria profesional, filosofía de trabajo y principios'
      },
      {
        id: 'contact',
        title: 'Enviar_Correo.exe',
        icon: 'mail',
        badge: 'Online',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: 'Ponte en contacto para ofertas de trabajo, consultoría o proyectos'
      },
      {
        id: 'media-player',
        title: 'Reproductor.exe',
        icon: 'disc',
        badge: 'Audio',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'Reproductor de audio clásico con visualizador de espectro en tiempo real'
      }
    ],
    projectCategories: [
      { id: 'all', label: 'Todos los Proyectos' },
      { id: 'fullstack', label: 'Apps Full-Stack' },
      { id: 'frontend', label: 'Frontend y UI' },
      { id: 'backend', label: 'Backend y Cloud' },
      { id: 'tools', label: 'Herramientas Dev' },
      { id: 'opensource', label: 'Código Abierto' },
    ],
    projects: [
      {
        id: 'omniflow',
        title: 'OmniFlow - Colaboración de Tareas en Tiempo Real',
        tagline: 'Plataforma de trabajo en equipo con tableros Kanban interactivos y WebSockets',
        description: 'Espacio de trabajo moderno con sincronización instantánea multiusuario mediante WebSockets, actualizaciones optimistas de interfaz y analíticas de productividad.',
        category: 'fullstack',
        tags: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'TailwindCSS'],
        metrics: '⚡ Sincronización <50ms | Calificación 4.9/5',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.4.0',
        lastUpdated: 'Julio 2026',
        highlights: [
          'Movimiento de tarjetas en vivo sin conflictos mediante sincronización de estado liviana',
          'Actualizaciones optimistas de UI con almacenamiento en caché local sin conexión',
          'Control de acceso basado en roles (RBAC) con JWT seguro y cookies HTTP-only'
        ],
        architecture: 'SPA en React con backend en Node.js Fastify y PostgreSQL indexado'
      },
      {
        id: 'hyperscale-commerce',
        title: 'HyperScale - Motor de E-Commerce de Alto Rendimiento',
        tagline: 'Sistema de pagos distribuido capaz de procesar 15.000+ pedidos por minuto',
        description: 'Plataforma transaccional tolerante a fallos con tiempos de respuesta inferiores a 100 ms. Evita cobros duplicados en redes inestables mediante claves idempotentes.',
        category: 'backend',
        tags: ['Go (Golang)', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Docker'],
        metrics: '🛍️ $12M+ Procesados | 99.99% Disponibilidad',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v3.1.2',
        lastUpdated: 'Junio 2026',
        highlights: [
          'Claves de idempotencia distribuidas que evitan pagos duplicados en conexiones lentas',
          'Caché multicapa con Redis que reduce la carga de la base de datos relacional en más del 70%',
          'Procesamiento asíncrono con pools de trabajadores eficientes en memoria escritos en Go'
        ],
        architecture: 'Microservicios en Go dentro de contenedores en la nube con frontend en Next.js'
      },
      {
        id: 'devpulse',
        title: 'DevPulse - Análisis de Calidad y Monorrepositorios',
        tagline: 'Herramienta CLI y panel para visualizar dependencias circulares y arquitectura',
        description: 'Software de línea de comandos y panel web que inspecciona repositorios extensos para detectar cuellos de botella, dependencias cíclicas y cobertura de pruebas.',
        category: 'tools',
        tags: ['TypeScript', 'Node.js', 'D3.js', 'React', 'Tree-sitter', 'Vite'],
        metrics: '📦 180k+ Descargas npm | Usado por 60+ equipos de ingeniería',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.8.0',
        lastUpdated: 'Mayo 2026',
        highlights: [
          'Análisis AST ultrarrápido a través de miles de archivos en segundos',
          'Gráfico interactivo con D3.js con zoom topológico y filtros de ramas',
          'Integración con GitHub Actions para comentarios automáticos en pull requests'
        ]
      },
      {
        id: 'soundwave-studio',
        title: 'SoundWave - Sintetizador de Audio DSP Web',
        tagline: 'Estudio de síntesis sonora a 60 FPS desarrollado con Web Audio API puro',
        description: 'Aplicación interactiva de experimentación de sonido y análisis de frecuencias con osciladores duales, filtros analógicos virtuales y exportación a formato WAV.',
        category: 'opensource',
        tags: ['Web Audio API', 'JavaScript', 'HTML5 Canvas', 'TailwindCSS'],
        metrics: '🎵 45k Usuarios Activos Mensuales | 60 FPS',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.0.1',
        lastUpdated: 'Abril 2026',
        highlights: [
          'Espectro FFT en tiempo real con renderizado fluido a 60 FPS en Canvas',
          'Integración estándar con teclados Web MIDI sin plugins externos',
          'Grabación y exportación de archivos WAV directamente en el navegador'
        ]
      },
      {
        id: 'cloudsentinel',
        title: 'CloudSentinel - Demonio de Monitoreo Ultraligero',
        tagline: 'Agente de métricas de bajo consumo (<15MB RAM) para clústeres de servidores',
        description: 'Agente de observabilidad eficiente en Go que recopila métricas de CPU, memoria, disco y latencia de red para Prometheus y paneles Grafana.',
        category: 'backend',
        tags: ['Go', 'Prometheus', 'Grafana', 'Docker', 'Linux/Nginx'],
        metrics: '📊 Uso de Memoria <15MB | 50.000 métricas/seg',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.4.0',
        lastUpdated: 'Marzo 2026',
        highlights: [
          'Huella de memoria mínima que no compite con las aplicaciones principales',
          'Transmisión de métricas de baja latencia con protocol buffers compactos',
          'Despacho instantáneo de alertas a Slack, Telegram y Discord'
        ]
      },
      {
        id: 'safevault',
        title: 'SafeVault - Gestor de Claves Cifradas en el Cliente',
        tagline: 'Bóveda de credenciales y variables de entorno cifradas con AES-GCM 256-bit',
        description: 'Aplicación web segura para gestionar secretos y claves API de equipo. Todas las operaciones criptográficas se realizan en el cliente antes de sincronizar.',
        category: 'frontend',
        tags: ['TypeScript', 'Web Crypto API', 'React', 'TailwindCSS', 'IndexedDB'],
        metrics: '🔒 Cifrado de Conocimiento Cero en el Cliente',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.2.0',
        lastUpdated: 'Febrero 2026',
        highlights: [
          'Implementación de Web Crypto API estándar (AES-GCM + PBKDF2)',
          'Exportación en un clic de archivos .env cifrados para equipos',
          'Arquitectura offline-first con almacenamiento seguro en IndexedDB'
        ]
      }
    ],
    skillsTabs: {
      general: "General",
      devices: "Administrador de Dispositivos",
      performance: "Rendimiento y Benchmarks",
      environment: "Variables de Entorno"
    },
    skillCategories: [
      {
        id: 'frontend',
        name: 'Adaptador de Pantalla e Interfaz (Frontend)',
        icon: 'monitor',
        driverVersion: 'v19.0.0 (React 19 y Web Moderna)',
        status: 'Funciona correctamente',
        skills: [
          { name: 'React 19, Next.js y TypeScript', level: 96, experience: '7+ años', details: 'Server components, hooks personalizados, optimización de renderizado' },
          { name: 'Tailwind CSS, HTML5 y Diseño Responsivo', level: 95, experience: '6+ años', details: 'Sistemas de diseño modulares, accesibilidad WCAG, estilo 98.css retro' },
          { name: 'Gestión de Estado (Zustand, TanStack Query, Redux)', level: 92, experience: '6+ años', details: 'Actualizaciones optimistas, sincronización de caché, almacenamiento offline' },
          { name: 'Gráficos Web y Visualización (Canvas, D3.js, WebGL)', level: 85, experience: '4+ años', details: 'Gráficos interactivos, visualización de datos, efectos de espectro' }
        ]
      },
      {
        id: 'backend',
        name: 'Conjunto de Chips / Placa Base (Backend y APIs)',
        icon: 'server',
        driverVersion: 'v20.0.0 (Sistemas Distribuidos)',
        status: 'Optimizado',
        skills: [
          { name: 'Node.js, Express y Fastify', level: 94, experience: '7+ años', details: 'Arquitecturas REST y GraphQL, APIs con streaming, ciclo de eventos asíncrono' },
          { name: 'Go (Golang) y Python', level: 88, experience: '4+ años', details: 'Microservicios de alta concurrencia, scripts de datos, pools de goroutines' },
          { name: 'PostgreSQL, Drizzle ORM y Prisma', level: 92, experience: '6+ años', details: 'Optimización de consultas SQL, estrategias de indexación, pool de conexiones' },
          { name: 'Caché con Redis y Colas de Mensajes', level: 90, experience: '5+ años', details: 'Transmisión pub/sub, bloqueos distribuidos, control de límites de tasa' }
        ]
      },
      {
        id: 'devops',
        name: 'Tarjeta de Red (DevOps y Nube)',
        icon: 'network',
        driverVersion: 'v4.10.0 (Nube y Contenedores)',
        status: 'Funciona correctamente',
        skills: [
          { name: 'Docker y Kubernetes', level: 90, experience: '5+ años', details: 'Construcciones multi-etapa, administración de pods, controladores ingress' },
          { name: 'Plataformas Cloud (AWS y Google Cloud)', level: 91, experience: '6+ años', details: 'EC2/Cloud Run, S3, políticas de seguridad IAM, redes VPC' },
          { name: 'Pipelines CI/CD (GitHub Actions)', level: 93, experience: '6+ años', details: 'Matrices de pruebas automatizadas, despliegues sin tiempo de inactividad' },
          { name: 'Monitoreo y Registros (Prometheus, Grafana)', level: 86, experience: '4+ años', details: 'Paneles de telemetría en tiempo real, seguimiento de errores, alertas' }
        ]
      },
      {
        id: 'tools',
        name: 'Controlador de Almacenamiento y Herramientas',
        icon: 'hard-drive',
        driverVersion: 'v2.40.0 (Git y Utilidades)',
        status: 'Funciona correctamente',
        skills: [
          { name: 'Git, GitHub y Flujos Monorepo', level: 95, experience: '7+ años', details: 'Estrategias de ramificación, revisiones de código, lanzamientos continuos' },
          { name: 'Pruebas Automatizadas (Jest, Vitest, Playwright)', level: 90, experience: '5+ años', details: 'Pruebas unitarias, de integración y suites de regresión end-to-end' },
          { name: 'Arquitectura de Código Limpio y Patrones', level: 94, experience: '7+ años', details: 'Principios SOLID, arquitectura hexagonal, diseño guiado por el dominio' }
        ]
      }
    ],
    career: [
      {
        period: '2023 - Presente',
        role: 'Ingeniero de Software Full-Stack Senior',
        company: 'NovaCloud Solutions',
        location: 'San Francisco, CA (Remoto)',
        type: 'Tiempo completo',
        achievements: [
          'Diseñé y construí un panel de analíticas empresariales utilizado por más de 80.000 ingenieros diarios, reduciendo el tiempo de carga de 3,2 s a 450 ms',
          'Desarrollé microservicios robustos en Go y PostgreSQL con caché multinivel en Redis para transacciones de alto valor',
          'Supervisé a 6 ingenieros júnior y de nivel medio en estándares de TypeScript, revisiones de código y pruebas automáticas'
        ],
        technologies: ['React 19', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
      },
      {
        period: '2021 - 2023',
        role: 'Ingeniero de Software Full-Stack',
        company: 'Apex Digital Systems',
        location: 'Austin, TX / Remoto',
        type: 'Tiempo completo',
        achievements: [
          'Lideré la modernización del frontend migrando a React y Next.js, elevando la puntuación de Lighthouse de 52 a 98',
          'Implementé flujos automatizados de liquidación de pagos con Stripe procesando más de $20M anuales sin discrepancias',
          'Reduje el gasto mensual en infraestructura AWS en un 24% mediante optimización de contenedores y caché perimetral'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe API', 'Docker']
      },
      {
        period: '2019 - 2021',
        role: 'Desarrollador de Software',
        company: 'Vanguard Web Studio',
        location: 'San José, CA',
        type: 'Tiempo completo',
        achievements: [
          'Desarrollé más de 12 aplicaciones web para clientes corporativos con integraciones de CMS y APIs REST',
          'Creé una biblioteca de componentes internos que redujo el tiempo de lanzamiento de nuevas funciones en un 35%'
        ],
        technologies: ['JavaScript', 'React', 'Node.js', 'Express', 'TailwindCSS', 'PostgreSQL']
      }
    ],
    education: [
      {
        degree: 'Licenciatura en Ciencias de la Computación (B.S. in CS)',
        institution: 'University of California, Berkeley',
        period: '2015 - 2019',
        details: 'Graduado Magna Cum Laude (Promedio 3.90/4.00). Especialización en Sistemas Distribuidos, Algoritmos y Arquitectura de Software.'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        year: '2024',
        badgeId: 'AWS-SAA-84920'
      },
      {
        name: 'Google Cloud Certified Professional Cloud Developer',
        issuer: 'Google Cloud',
        year: '2023',
        badgeId: 'GCP-PCD-19384'
      }
    ],
    aboutContent: `===================================================================
LEEME_SobreMi.txt - La Trayectoria de Mirza Maulana
Última Modificación: Agosto 2026 | Formato: Bloc de Notas de Windows 98
===================================================================

¡Hola! Soy Mirza Maulana, un Ingeniero de Software Full-Stack Senior radicado en San Francisco, California.

[ HISTORIA DE ORIGEN ]
Escribí mis primeras líneas de código en una computadora Windows 98 de color marfil con monitor CRT. Desde inspeccionar el código fuente de páginas web hasta crear pequeños scripts de lógica, desarrollé una pasión duradera por la informática y el desarrollo de software.

Durante mis más de 7 años en la industria tecnológica, he aplicado esa curiosidad en la creación de aplicaciones web modernas, rápidas y fiables para usuarios de todo el mundo.

[ TRES PRINCIPIOS FUNDAMENTALES ]
1. El Rendimiento es la Característica Principal:
   Nada deteriora más la experiencia del usuario que la latencia innecesaria. Optimizo cada ruta crítica desde las consultas a la base de datos hasta el renderizado en pantalla.

2. Arquitectura Limpia y Tipada:
   Priorizo un código estructurado en TypeScript, con separación modular de responsabilidades y pruebas automáticas para asegurar la estabilidad del proyecto.

3. Comunicación y Trabajo en Equipo:
   El mejor software surge del trabajo conjunto. Me enfoco en mantener una comunicación clara con diseñadores, líderes de producto e ingenieros.

[ OPORTUNIDADES DE INTERÉS ]
Actualmente estoy disponible para:
- Puestos Senior / Líder de Ingeniería de Software Full-Stack
- Especialista Frontend (React / Next.js / TypeScript)
- Proyectos de consultoría en rendimiento web y arquitectura cloud

¡Te invito a explorar los iconos del escritorio, revisar el currículum de 1 página o escribirme un correo electrónico!

Correo: email-belum-ditambahkan@example.com
GitHub: https://github.com
LinkedIn: https://www.linkedin.com/in/mirza-maulana-506717391/
`,
    terminal: {
      bootText: `Microsoft(R) Windows 98 Segunda Edición
(C)Copyright Microsoft Corp 1981-1998. Portafolio de Mirza Maulana.

Escriba 'help' para ver la lista de comandos disponibles.
Escriba 'fastcv' para abrir el resumen de currículum de 1 página.
Escriba 'projects' para explorar los proyectos de software.`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `COMANDOS DISPONIBLES:
-----------------------------------------------------------
  help         - Muestra esta lista de ayuda
  fastcv       - Abre la ventana de currículum de 1 página
  projects     - Abre el explorador de proyectos
  skills       - Abre el administrador de dispositivos (habilidades)
  whoami       - Muestra el resumen del desarrollador
  contact      - Muestra información de contacto y enlaces
  clear / cls  - Limpia la pantalla de la terminal
  date         - Muestra la fecha y hora del sistema
  cat <file>   - Lee un archivo (ej: 'cat resume.txt')
  shutdown     - Abre el cuadro de diálogo para apagar el equipo
-----------------------------------------------------------`,
      whoamiText: `PERFIL DE USUARIO: Mirza Maulana
CARGO: Ingeniero de Software Full-Stack Senior (7+ Años de Experiencia)
TECNOLOGÍAS: React 19, TypeScript, Node.js, Go, PostgreSQL, Redis, AWS
UBICACIÓN: San Francisco, CA (Disponible para Trabajo Remoto)
FILOSOFÍA: "Crear software que sea rápido, confiable y resuelva problemas reales."`,
      contactText: `CANALES DE CONTACTO:
-----------------------------------------------------------
✉️  Correo:    email-belum-ditambahkan@example.com
💼  LinkedIn:  www.linkedin.com/in/mirza-maulana-506717391
🐙  GitHub:    github.com/mirzatiji87-source
📍  Ubicación: San Francisco, CA (Remoto)
-----------------------------------------------------------
Consejo: ¡Escriba 'fastcv' para abrir el currículum listo para imprimir!`,
      commandNotFound: "Comando o nombre de archivo no reconocido: '{cmd}'. Escriba 'help' para ver la lista."
    },
    clippyKnowledge: [
      {
        keywords: ['contratar', 'empleo', 'trabajo', 'salario', 'disponible', 'contrato', 'puesto', 'vacante'],
        response: "¡Parece que tienes interés en contratar a Mirza Maulana! Actualmente está disponible para roles Full-Stack o Frontend Senior (Remoto o Híbrido). ¿Deseas que abra el currículum de 1 página o te muestre sus datos de contacto?"
      },
      {
        keywords: ['proyecto', 'portafolio', 'repositorio', 'app', 'codigo', 'github'],
        response: "Mirza ha desarrollado varios proyectos en producción, incluidos la plataforma de tareas en tiempo real OmniFlow y el motor de comercio electrónico HyperScale. ¿Quieres que abra el Explorador de Proyectos?"
      },
      {
        keywords: ['habilidad', 'tecnologia', 'stack', 'react', 'typescript', 'golang', 'node', 'database'],
        response: "El stack principal de Mirza incluye React 19, TypeScript, Next.js, Node.js, Go, PostgreSQL, Redis y Docker/Kubernetes. ¡Puedes ver el desglose en el Administrador de Dispositivos!"
      },
      {
        keywords: ['contacto', 'correo', 'email', 'telefono', 'linkedin', 'mensaje'],
        response: "Puedes escribirle a Mirza directamente a email-belum-ditambahkan@example.com o contactarlo por LinkedIn. ¡Suele responder en menos de 24 horas!"
      },
      {
        keywords: ['experiencia', 'años', 'historia', 'empresa', 'educacion', 'carrera'],
        response: "Mirza cuenta con más de 7 años de experiencia profesional como ingeniero de software, habiendo trabajado en NovaCloud y Apex Digital. Se graduó Magna Cum Laude en Ciencias de la Computación en UC Berkeley."
      },
      {
        keywords: ['hola', 'buenos dias', 'quien eres', 'ayuda'],
        response: "¡Hola! Soy Clippy, tu asistente de Windows 98 para el portafolio de Mirza Maulana. ¡Puedo ayudarte a encontrar su currículum, ver sus proyectos o consultar sus habilidades técnicas!"
      }
    ]
  },

  // ===================== 日本語 =====================
  ja: {
    languageName: "日本語",
    langCode: "ja",
    flag: "🇯🇵",
    personal: {
      name: "Mirza Maulana (アレックス・チェン)",
      handle: "@mirza_maulana",
      title: "シニア フルスタック ソフトウェアエンジニア",
      email: "email-belum-ditambahkan@example.com",
      location: "米国 サンフランシスコ (リモート勤務対応)",
      status: "シニア / リード エンジニア職に就業可能",
      bio: "7年以上の実務経験を持つソフトウェアエンジニア。高パフォーマンスなWebアプリケーション、スケーラブルなマイクロサービス、信頼性の高いデータ基盤の設計・開発を得意としています。型安全で保守性が高く、ユーザー体験に優れた設計を追求しています。",
      github: "https://github.com",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Second Edition v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (ワークステーションモード)",
        memory: "32.0 GB RAM",
        graphics: "統合高解像度ディスプレイアダプター",
        systemType: "64ビット アーキテクチャ コンピューター システム",
      }
    },
    ui: {
      start: "スタート",
      shutDown: "Windows の終了...",
      programs: "プログラム",
      documents: "最近使ったファイル",
      settings: "設定",
      help: "ヘルプ",
      run: "ファイル名を指定して実行...",
      ok: "OK",
      cancel: "キャンセル",
      apply: "適用",
      ready: "準備完了",
      address: "アドレス:",
      search: "プロジェクトや技術を検索...",
      properties: "プロジェクトのプロパティ",
      viewSource: "ソースコード",
      launchDemo: "デモを表示",
      printResume: "印刷 / PDF保存",
      copyEmail: "メールをコピー",
      copied: "メールアドレスをコピーしました！",
      soundEnabled: "効果音: オン",
      soundDisabled: "効果音: ミュート",
      switchLanguage: "言語の選択",
      crtFilter: "CRT画面効果",
      recruiterFastPass: "⚡ 採用担当者向け 1枚要約レジュメ",
      featured: "注目",
      highlights: "主要な技術ハイライト:",
      fullStackArch: "アーキテクチャ & 技術スタック:",
      objectsFound: "個のオブジェクトが見つかりました",
      sendTransmission: "メッセージ送信",
      yourName: "お名前:",
      yourEmail: "メールアドレス:",
      subject: "件名:",
      message: "本文:",
      sendMessage: "送信する",
      messageSent: "送信準備が完了しました！",
      composeAnother: "別のメッセージを作成",
      sendEmailPrompt: "お使いのメーラーに本文がセットされました。直接以下のメール宛てにご連絡いただくことも可能です:",
      directContact: "直接連絡先:",
      responseTime: "24時間以内に返信",
      clippyTitle: "Office 98 アシスタント (クリッパー)",
      clippySubtitle: "Mirza Maulana ポートフォリオ案内役",
      clippyWelcome: "こんにちは！Mirza Maulana のポートフォリオへようこそ。1枚要約レジュメの表示、主要プロジェクトの案内、技術スキルの確認など、何かお手伝いできることはありますか？",
      clippyThinking: "クリッパーが考え中...",
      askClippyPlaceholder: "Mirza についてクリッパーに質問...",
      quickPrompts: [
        { label: "⚡ 1枚レジュメ", query: "Mirzaの要約レジュメを見せてください" },
        { label: "💼 主要プロジェクト", query: "代表的な制作実績やプロジェクトを教えてください" },
        { label: "⚙️ 得意スキル", query: "主な技術スタックと得意分野は何ですか？" },
        { label: "✉️ お問い合わせ", query: "Mirzaへの連絡方法や採用について教えてください" },
      ],
      shutdownTitle: "Windows の終了",
      shutdownPrompt: "コンピュータをどのようにしますか？",
      shutdownOption1: "コンピュータの電源を切れる状態にする",
      shutdownOption2: "再起動する (Windows 98 の再起動)",
      shutdownOption3: "MS-DOS モードで再起動する",
      safeToTurnOff: "コンピュータの電源を切る準備ができました。",
      rebootSystem: "Windows 98 を再起動",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: '要約レジュメ.pdf',
        icon: 'file-text',
        badge: '1枚要約',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: '採用担当者・エンジニアリーダー向けにまとめた1ページ履歴書'
      },
      {
        id: 'projects',
        title: 'プロジェクト一覧',
        icon: 'folder-git2',
        badge: '6件',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'フルスタックWebアプリ、クラウド基盤、OSSの制作実績'
      },
      {
        id: 'skills',
        title: 'デバイスマネージャー.sys',
        icon: 'cpu',
        badge: '正常稼働',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: '技術スタック、ベンチマークスコア、環境変数の確認'
      },
      {
        id: 'terminal',
        title: 'MS-DOSプロンプト.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: '対話型のコマンドラインシェルと便利な開発コマンド'
      },
      {
        id: 'about',
        title: 'はじめにお読みください.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'エンジニアとしての歩み、設計思想、大切にしている原則'
      },
      {
        id: 'contact',
        title: 'メール作成.exe',
        icon: 'mail',
        badge: 'オンライン',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: '採用のご相談、技術コンサルティング、案件のご連絡'
      },
      {
        id: 'media-player',
        title: 'メディアプレイヤー.exe',
        icon: 'disc',
        badge: 'オーディオ',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'リアルタイム周波数スペクトラム表示付きクラシックプレイヤー'
      }
    ],
    projectCategories: [
      { id: 'all', label: '全プロジェクト' },
      { id: 'fullstack', label: 'フルスタック' },
      { id: 'frontend', label: 'フロントエンド' },
      { id: 'backend', label: 'バックエンド' },
      { id: 'tools', label: '開発ツール' },
      { id: 'opensource', label: 'OSS' },
    ],
    projects: [
      {
        id: 'omniflow',
        title: 'OmniFlow - リアルタイム共同タスク管理基盤',
        tagline: 'WebSocketを活用したリアルタイム同期カンバンボードとチームワークスペース',
        description: 'チーム向けの最新ワークフロー管理プラットフォーム。WebSocketによる高速なマルチユーザー同期、楽観的UI更新、直感的なドラッグ＆ドロップタスク管理を実装。',
        category: 'fullstack',
        tags: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'TailwindCSS'],
        metrics: '⚡ 同期遅延 <50ms | ユーザー評価 4.9/5',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.4.0',
        lastUpdated: '2026年7月',
        highlights: [
          '軽量な状態同期プロトコルによる競合のないリアルタイムカード移動',
          'オフライン時もローカルキャッシュでストレスなく動作する楽観的UI設計',
          'JWTとSecure Cookieを用いた堅牢なロールベースアクセス制御 (RBAC)'
        ],
        architecture: 'フロントエンド React SPA ＋ Fastify (Node.js) ＋ PostgreSQL'
      },
      {
        id: 'hyperscale-commerce',
        title: 'HyperScale - 高トラフィック向け決済・EC基盤',
        tagline: '毎分15,000件以上のトランザクションを安定処理する分散チェックアウト',
        description: '100ms未満のレスポンスタイムを維持する耐障害性の高い決済システム。不安定なネットワーク下でも二重請求を防ぐべき等性キーとマルチレイヤーキャッシュを完備。',
        category: 'backend',
        tags: ['Go (Golang)', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Docker'],
        metrics: '🛍️ 決済総額 $12M+ | 稼働率 99.99%',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v3.1.2',
        lastUpdated: '2026年6月',
        highlights: [
          '通信切断時でも二重課金を確実に防止する分散冪等性トークン設計',
          'RedisマルチレイヤーキャッシュによりRDBMSの負荷を70%以上削減',
          'メモリ効率に優れたGoワーカープールによる非同期キュー処理パイプライン'
        ],
        architecture: 'コンテナ化されたGoマイクロサービス ＋ Next.js Edgeフロントエンド'
      },
      {
        id: 'devpulse',
        title: 'DevPulse - モノレポ・コード品質分析ツール',
        tagline: '循環参照やボトルネックを自動検出するCLI & 依存関係ビジュアライザー',
        description: '大規模リポジトリのソースコードを高速走査し、循環依存、バンドルサイズの肥大化、テストカバレッジの不足箇所を可視化・レポートする開発者支援ツール。',
        category: 'tools',
        tags: ['TypeScript', 'Node.js', 'D3.js', 'React', 'Tree-sitter', 'Vite'],
        metrics: '📦 npm累計 18万+ DL | 60社以上の開発チームで導入',
        featured: true,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.8.0',
        lastUpdated: '2026年5月',
        highlights: [
          'Tree-sitterによる超高速AST解析で数万ファイルの構造を数秒でマッピング',
          'トポロジカルズームやブランチフィルターを備えたインタラクティブなD3.jsグラフ',
          'GitHub Actionsと連携したPull Requestへの構造差分自動コメント機能'
        ]
      },
      {
        id: 'soundwave-studio',
        title: 'SoundWave - ブラウザDSPオーディオシンセサイザー',
        tagline: 'Web Audio APIネイティブ実装による60FPSサウンド実験スタジオ',
        description: 'ブラウザ上で動作するシンセサイザーおよび音響解析ツール。Web Audio APIのデュアルオシレーター、バーチャルアナログフィルター、ロスレスWAV保存に対応。',
        category: 'opensource',
        tags: ['Web Audio API', 'JavaScript', 'HTML5 Canvas', 'TailwindCSS'],
        metrics: '🎵 月間アクティブ 4.5万人 | 60 FPS描画',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v2.0.1',
        lastUpdated: '2026年4月',
        highlights: [
          'HTML5 CanvasによるリアルタイムFFT周波数スペクトラムの滑らかな描画',
          'Web MIDI標準による外部MIDIキーボードからのゼロレイテンシ演奏',
          'サーバーを経由せずブラウザ単体で完結する高品質WAVファイル書き出し'
        ]
      },
      {
        id: 'cloudsentinel',
        title: 'CloudSentinel - 超軽量メトリクス収集デーモン',
        tagline: 'メモリ消費15MB未満で動作するサーバー監視エージェント',
        description: 'Goで書かれた高効率なサーバー観測デーモン。CPU、メモリ、ディスクI/O、ネットワーク遅延メトリクスを収集し、PrometheusやGrafanaにリアルタイム連携。',
        category: 'backend',
        tags: ['Go', 'Prometheus', 'Grafana', 'Docker', 'Linux/Nginx'],
        metrics: '📊 メモリ使用量 <15MB | 毎秒50,000メトリクス処理',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.4.0',
        lastUpdated: '2026年3月',
        highlights: [
          'メインアプリケーションの負荷を圧迫しない極小のフットプリント',
          '軽量なプロトコルバッファを用いた低遅延ストリーミング配信',
          'Slack、Telegram、Discordへの即時アラート通知Webhook連携'
        ]
      },
      {
        id: 'safevault',
        title: 'SafeVault - クライアントサイド暗号化シークレット管理',
        tagline: 'AES-GCM 256ビットによる完全クライアント側暗号化キーマネージャー',
        description: 'チームの環境変数やAPIキーを安全に共有・管理できるWebアプリ。すべての暗号化・復号処理はクラウド送信前にブラウザ内で完結（ゼロノレッジ設計）。',
        category: 'frontend',
        tags: ['TypeScript', 'Web Crypto API', 'React', 'TailwindCSS', 'IndexedDB'],
        metrics: '🔒 ゼロノレッジ クライアント暗号化',
        featured: false,
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        version: 'v1.2.0',
        lastUpdated: '2026年2月',
        highlights: [
          '業界標準のWeb Crypto API（AES-GCM ＋ PBKDF2）による堅牢な実装',
          '暗号化された.envファイルの一括エクスポート＆インポート機能',
          'IndexedDBローカルストレージを活用したオフラインファースト動作'
        ]
      }
    ],
    skillsTabs: {
      general: "全般",
      devices: "デバイスマネージャー (スキル)",
      performance: "パフォーマンス指標",
      environment: "環境変数"
    },
    skillCategories: [
      {
        id: 'frontend',
        name: 'ディスプレイ & UI アダプター (フロントエンド技術)',
        icon: 'monitor',
        driverVersion: 'v19.0.0 (React 19 & モダンWeb)',
        status: '正常に動作しています',
        skills: [
          { name: 'React 19, Next.js & TypeScript', level: 96, experience: '7年以上', details: 'Server Components、カスタムフック、レンダリング最適化、厳格な型安全性' },
          { name: 'Tailwind CSS, HTML5 & レスポンシブ設計', level: 95, experience: '6年以上', details: 'モジュール型デザインシステム、WCAGアクセシビリティ、レトロ98.css' },
          { name: '状態管理 (Zustand, TanStack Query, Redux)', level: 92, experience: '6年以上', details: '楽観的更新、キャッシュ同期戦略、オフライン永続化' },
          { name: 'Webグラフィックス & 可視化 (Canvas, D3.js, WebGL)', level: 85, experience: '4年以上', details: 'インタラクティブグラフ、データ可視化、オーディオスペクトラム' }
        ]
      },
      {
        id: 'backend',
        name: 'マザーボード チップセット (バックエンド & API設計)',
        icon: 'server',
        driverVersion: 'v20.0.0 (分散システム)',
        status: '最適化済み',
        skills: [
          { name: 'Node.js, Express & Fastify', level: 94, experience: '7年以上', details: 'REST & GraphQL設計、ストリーミングAPI、イベントループチューニング' },
          { name: 'Go (Golang) & Python', level: 88, experience: '4年以上', details: '高並行マイクロサービス、データ処理スクリプト、Goワーカープール' },
          { name: 'PostgreSQL, Drizzle ORM & Prisma', level: 92, experience: '6年以上', details: 'SQLクエリチューニング、インデックス設計、コネクションプール最適化' },
          { name: 'Redis キャッシュ & メッセージキュー', level: 90, experience: '5年以上', details: 'Pub/Subストリーミング、分散ロック、レート制限機構' }
        ]
      },
      {
        id: 'devops',
        name: 'ネットワーク インターフェース (DevOps & クラウド)',
        icon: 'network',
        driverVersion: 'v4.10.0 (クラウド & コンテナ)',
        status: '正常に動作しています',
        skills: [
          { name: 'Docker & Kubernetes', level: 90, experience: '5年以上', details: 'マルチステージビルド、Pod管理、Ingress設定' },
          { name: 'クラウド基盤 (AWS & Google Cloud)', level: 91, experience: '6年以上', details: 'EC2 / Cloud Run、S3、IAMセキュリティ、VPCネットワーク' },
          { name: 'CI/CD パイプライン (GitHub Actions)', level: 93, experience: '6年以上', details: '自動テストマトリクス、ゼロダウンタイムデプロイ、Lint自動化' },
          { name: '監視・ログ収集 (Prometheus, Grafana)', level: 86, experience: '4年以上', details: 'リアルタイムメトリクスダッシュボード、エラー追跡、アラート設計' }
        ]
      },
      {
        id: 'tools',
        name: 'ストレージ & 周辺機器コントローラー (ツール・実践手法)',
        icon: 'hard-drive',
        driverVersion: 'v2.40.0 (Git & 開発ツール)',
        status: '正常に動作しています',
        skills: [
          { name: 'Git, GitHub & モノレポ開発フロー', level: 95, experience: '7年以上', details: 'ブランチ戦略、コードレビュー徹底、リリース自動化' },
          { name: '自動テスト (Jest, Vitest, Playwright)', level: 90, experience: '5年以上', details: '単体テスト、結合テスト、E2Eリグレッションテスト' },
          { name: 'クリーンコード & ソフトウェア設計パターン', level: 94, experience: '7年以上', details: 'SOLID原則、ヘキサゴナルアーキテクチャ、DDD' }
        ]
      }
    ],
    career: [
      {
        period: '2023年 - 現在',
        role: 'シニア フルスタック ソフトウェアエンジニア',
        company: 'NovaCloud Solutions',
        location: '米国 サンフランシスコ (リモート)',
        type: '正社員',
        achievements: [
          '日次8万人以上のエンジニアが利用する分析ダッシュボードを再設計・構築し、初期読込を3.2秒から450ミリ秒へと大幅改善',
          'Go言語とPostgreSQLを用いた高負荷トランザクション処理マイクロサービスを構築し、多層Redisキャッシュを導入',
          '6名の中堅・若手エンジニアのメンターを担当し、厳格なTypeScript型定義と自動テストの標準化を推進'
        ],
        technologies: ['React 19', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
      },
      {
        period: '2021年 - 2023年',
        role: 'フルスタック ソフトウェアエンジニア',
        company: 'Apex Digital Systems',
        location: '米国 オースティン / リモート',
        type: '正社員',
        achievements: [
          'レガシーなフロントエンドをReactおよびNext.jsに刷新し、Lighthouseパフォーマンススコアを52から98へ向上',
          '年間2000万ドル規模のStripe決済自動照合システムを設計し、決済不整合ゼロを達成',
          'コンテナ集約とエッジキャッシュ最適化により、AWS月額インフラコストを24%削減'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe API', 'Docker']
      },
      {
        period: '2019年 - 2021年',
        role: 'ソフトウェアデベロッパー',
        company: 'Vanguard Web Studio',
        location: '米国 サンノゼ',
        type: '正社員',
        achievements: [
          '企業クライアント向けに12件以上の高レスポンシブWebアプリケーションおよびREST APIを構築',
          '社内共通UIコンポーネントライブラリを作成し、新機能の市場投入スピードを35%短縮'
        ],
        technologies: ['JavaScript', 'React', 'Node.js', 'Express', 'TailwindCSS', 'PostgreSQL']
      }
    ],
    education: [
      {
        degree: '計算機科学 学士 (B.S. in Computer Science)',
        institution: 'カリフォルニア大学バークレー校 (UC Berkeley)',
        period: '2015年 - 2019年',
        details: 'Magna Cum Laude (成績優秀 GPA 3.90/4.00) で卒業。分散システム、アルゴリズム、ソフトウェア工学を専攻。'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        year: '2024年',
        badgeId: 'AWS-SAA-84920'
      },
      {
        name: 'Google Cloud Certified Professional Cloud Developer',
        issuer: 'Google Cloud',
        year: '2023年',
        badgeId: 'GCP-PCD-19384'
      }
    ],
    aboutContent: `===================================================================
はじめにお読みください.txt - Mirza Maulana の自己紹介とエンジニアとしての歩み
最終更新: 2026年8月 | 形式: Windows 98 メモ帳
===================================================================

こんにちは！サンフランシスコ在住のシニアフルスタックソフトウェアエンジニア、Mirza Maulana（アレックス・チェン）です。

[ エンジニアリングの原点 ]
私が初めてプログラミングに出会ったのは、ベージュ色の丸みのあるCRTモニターを積んだWindows 98 PCでした。WebページのHTMLソースを覗き見たり、簡単なスクリプトを組み立てていくうちに、コンピュータとソフトウェアの世界に夢中になりました。

実務経験7年を経た現在も、その当時のワクワク感を胸に、世界中の人々が快適に使える高速で信頼性の高いモダンWebシステムを日々開発しています。

[ 大切にしている3つの設計原則 ]
1. パフォーマンスは最大の機能である:
   不必要な待機時間はユーザー体験を大きく損ないます。APIの応答からブラウザの描画まで、クリティカルパスの最適化を徹底します。

2. 保守性と型安全性の追求:
   厳格なTypeScript型定義、明確なモジュール分割、自動テストを重視し、チームが拡大しても破綻しない堅牢なコードベースを築きます。

3. 誠実なコミュニケーション:
   優れたソフトウェアは良いチームから生まれます。プロダクト、デザイン、ビジネスの仲間と密に連携し、建設的な議論を大切にします。

[ 歓迎する機会・ポジション ]
現在、以下の機会を歓迎しています:
- シニア / リード フルスタック ソフトウェアエンジニア
- シニア フロントエンド エンジニア (React / Next.js / TypeScript)
- クラウドアーキテクチャ & Webパフォーマンス改善コンサルティング

デスクトップの各アイコンをダブルクリックして、1枚要約レジュメや制作物をご覧ください！

メール: email-belum-ditambahkan@example.com
GitHub: https://github.com
LinkedIn: https://www.linkedin.com/in/mirza-maulana-506717391/
`,
    terminal: {
      bootText: `Microsoft(R) Windows 98 Second Edition
(C)Copyright Microsoft Corp 1981-1998. Mirza Maulana ポートフォリオ.

'help' と入力すると利用可能なコマンド一覧を表示します。
'fastcv' で採用担当者向け1枚要約レジュメを開きます。
'projects' でプロジェクト一覧を表示します。`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `利用可能なコマンド一覧:
-----------------------------------------------------------
  help         - コマンドヘルプを表示
  fastcv       - 1枚要約レジュメを開く
  projects     - プロジェクトエクスプローラーを開く
  skills       - デバイスマネージャー (スキル一覧) を開く
  whoami       - 開発者プロフィールと設計思想を表示
  contact      - 連絡先とリンクを表示
  clear / cls  - 画面をクリア
  date         - 現在のシステム時刻を表示
  cat <file>   - テキストファイルを表示 (例: 'cat resume.txt')
  shutdown     - Windows の終了ダイアログを開く
-----------------------------------------------------------`,
      whoamiText: `開発者プロフィール: Mirza Maulana (アレックス・チェン)
職種: シニア フルスタック ソフトウェアエンジニア (実務7年以上)
技術スタック: React 19, TypeScript, Node.js, Go, PostgreSQL, Redis, AWS
拠点: 米国 サンフランシスコ (リモート勤務対応)
設計思想: "高速で、信頼性が高く、本質的な課題を解決するソフトウェアを創る。"`,
      contactText: `連絡先一覧:
-----------------------------------------------------------
✉️  メール:     email-belum-ditambahkan@example.com
💼  LinkedIn:   www.linkedin.com/in/mirza-maulana-506717391
🐙  GitHub:     github.com/mirzatiji87-source
📍  拠点:       San Francisco, CA (Remote Friendly)
-----------------------------------------------------------
ヒント: 'fastcv' と入力すると印刷用レジュメが開きます！`,
      commandNotFound: "コマンドまたはファイル名が正しくありません: '{cmd}'。'help' で一覧を確認できます。"
    },
    clippyKnowledge: [
      {
        keywords: ['採用', '仕事', '年収', '給与', '正社員', '契約', 'ポジション', 'hire', 'recruit'],
        response: "Mirza Maulana の採用をご検討いただきありがとうございます！Mirza は現在、シニア/リード フルスタックまたはフロントエンドのポジション（リモートまたはハイブリッド）に就業可能です。1枚要約レジュメを開きますか？"
      },
      {
        keywords: ['プロジェクト', '実績', '作品', '制作', 'repo', 'github', 'project'],
        response: "Mirza はリアルタイムタスク管理基盤『OmniFlow』や高トラフィックEC決済基盤『HyperScale』など、本番環境で稼働する実績を多数手掛けています。プロジェクト一覧を開きますか？"
      },
      {
        keywords: ['スキル', '技術', 'react', 'typescript', 'golang', 'node', 'database', 'postgres'],
        response: "Mirza の主要技術スタックは React 19, TypeScript, Next.js, Node.js, Go, PostgreSQL, Redis, Docker/Kubernetes です。デバイスマネージャーで詳細なベンチマークをご確認いただけます！"
      },
      {
        keywords: ['連絡', 'メール', '問い合わせ', 'contact', 'linkedin'],
        response: "Mirza へのご連絡は email-belum-ditambahkan@example.com または LinkedIn から直接可能です。通常24時間以内にご返信いたします！"
      },
      {
        keywords: ['経歴', '職歴', '学歴', '大学', '何年', '経験'],
        response: "Mirza は7年以上の実務経験があり、NovaCloud や Apex Digital でリードエンジニアを務めました。UCバークレー校の計算機科学科を優秀な成績（Magna Cum Laude）で卒業しています。"
      },
      {
        keywords: ['こんにちは', 'はじめまして', '誰', 'ヘルプ', 'hello'],
        response: "こんにちは！私は Windows 98 のオフィスアシスタント（クリッパー）です。Mirza Maulana のレジュメや制作実績、スキルのご案内をいたします！何でもお尋ねください。"
      }
    ]
  }
};
