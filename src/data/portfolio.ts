import type { Lang } from "@/context/LanguageContext";

export type Localized<T> = Record<Lang, T>;

export type Scene3DVariant =
  | "icosahedron"
  | "torusKnot"
  | "orbitalSpheres"
  | "octahedronGrid";

export type MockupType = "transit" | "academic" | "cosmic" | "portal" | "notes";

export interface ProjectSlide {
  url: string;
  caption: Localized<string>;
}

export interface ProjectItem {
  id: string;
  slug: string;
  category: Localized<string>;
  title: string;
  subtitle: Localized<string>;
  description: Localized<string>;
  challenge: Localized<string>;
  solution: Localized<string>;
  highlights: Localized<string[]>;
  tags: string[];
  year: string;
  mockupType: MockupType;
  imageUrl?: string;
  gallery?: ProjectSlide[];
  scene3dVariant: Scene3DVariant;
  demoUrl?: string;
  repoUrl?: string;
  reportUrl?: string;
  reportLabel?: Localized<string>;
}

export interface TestimonialItem {
  id: string;
  quote: Localized<string>;
  author: string;
  role: Localized<string>;
  initials: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  title: Localized<string>;
  description: Localized<string>;
  stack: string[];
  status: Localized<string>;
}

export interface ProcessStep {
  number: string;
  title: Localized<string>;
  description: Localized<string>;
}

export interface FaqItem {
  id: string;
  question: Localized<string>;
  answer: Localized<string>;
}

export interface CertificateItem {
  id: string;
  title: Localized<string>;
  issuer: string;
  date: string;
  credentialId: string;
  category: string;
  imageUrl?: string;
  pdfUrl?: string;
  description?: Localized<string>;
}

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  labelId: string;
  labelEn: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export const PROFILE = {
  fullName: "MUH ABRAR",
  displayName: "Muh. Maulana Abrar",
  brand: "abrar.",
  role: {
    id: "Mahasiswa Teknik Informatika · FIKOM UMI",
    en: "Informatics Student · FIKOM UMI",
  },
  email: "abrarmuh053@gmail.com",
  githubUsername: "abrarmuh053-cpu",
  cvUrl: "/cv-muh-maulana-abrar.pdf",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6282315969987",
  location: {
    id: "Makassar, Indonesia · WITA",
    en: "Makassar, Indonesia · UTC+8",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/abrarmuh053-cpu", handle: "@abrarmuh053-cpu" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muh-abrar-77a672458/",
      handle: "in/muh-abrar-77a672458",
    },
    { label: "Instagram", href: "https://instagram.com/mhmmadabrar13", handle: "@mhmmadabrar13" },
    { label: "WhatsApp", href: "https://wa.me/6282315969987", handle: "+62 823-1596-9987" },
    { label: "Email", href: "mailto:abrarmuh053@gmail.com", handle: "abrarmuh053@gmail.com" },
  ],
};

// Ordered to match actual vertical section order for smooth scroll-spy navigation.
export const NAV_LINKS = [
  { id: "work", href: "#work", label: { id: "Karya", en: "Work" } },
  { id: "services", href: "#services", label: { id: "Kolaborasi", en: "Collab" } },
  { id: "faq", href: "#faq", label: { id: "Alur & FAQ", en: "Process & FAQ" } },
  { id: "about", href: "#about", label: { id: "Tentang", en: "About" } },
  { id: "metrics", href: "#metrics", label: { id: "Aktivitas", en: "Activity" } },
];

export const HERO_COPY = {
  greeting: { id: "Halo, saya", en: "Hi, I'm" },
  status: {
    id: "Terbuka untuk magang & kolaborasi",
    en: "Open for internships & collab",
  },
  headlineTop: { id: "Dari ide", en: "From idea" },
  headlineBottom: { id: "ke live.", en: "to live." },
  description: {
    id: "Mahasiswa Teknik Informatika FIKOM UMI yang membangun aplikasi web modern, aplikasi desktop Java, dan antarmuka interaktif.",
    en: "Informatics student at FIKOM UMI building modern web apps, Java desktop software, and interactive interfaces.",
  },
  pills: {
    id: ["Web & UI", "Java & MySQL"],
    en: ["Web & UI", "Java & MySQL"],
  },
  ctaPrimary: { id: "Lihat Karya", en: "See the work" },
  interactionHint: {
    id: "Gerakkan kursor atau klik potret partikel",
    en: "Move cursor or click the particle portrait",
  },
};

export const TECH_STACK = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Java",
  "Java Swing",
  "MySQL",
  "Node.js",
  "Three.js",
  "Framer Motion",
  "Figma",
  "Git & GitHub",
  "REST API",
];

// Tambahkan proyek nyata baru di sini (otomatis menyesuaikan grid & filter di ProjectsSection).
export const PROJECTS: ProjectItem[] = [
  {
    id: "rewear-umi",
    slug: "rewear-umi",
    category: {
      id: "Web App · Marketplace Kampus",
      en: "Web App · Campus Marketplace",
    },
    title: "ReWear UMI — Marketplace Preloved Mahasiswa UMI",
    subtitle: {
      id: "Platform jual-beli barang preloved & COD khusus mahasiswa UMI",
      en: "Preloved & COD campus marketplace built for UMI students",
    },
    description: {
      id: "Marketplace preloved khusus mahasiswa Universitas Muslim Indonesia untuk menemukan, mengunggah, dan bertransaksi barang berkualitas di sekitar kampus secara praktis dengan sistem COD.",
      en: "A dedicated preloved marketplace for Universitas Muslim Indonesia students to discover, list, and trade quality secondhand items around campus via COD.",
    },
    challenge: {
      id: "Mahasiswa sering kesulitan mencari atau menjual kembali barang preloved berkualitas (pakaian, perlengkapan kuliah) dengan aman di lingkungan sekitar kampus.",
      en: "Students often struggle to safely buy or resell quality preloved clothes and college essentials within the campus community.",
    },
    solution: {
      id: "Membangun antarmuka marketplace responsif beridentitas visual UMI (hijau-emas) lengkap dengan alur 3 langkah (Masuk akun UMI, Temukan/Unggah barang, Checkout COD & Ulasan), wishlist interaktif, mode Gelap/Terang, dan Pusat Bantuan.",
      en: "Built a responsive campus marketplace featuring UMI's green-gold identity, a streamlined 3-step flow (UMI sign-in, browse/list items, COD checkout & reviews), interactive wishlist, Dark/Light mode, and Help Center.",
    },
    highlights: {
      id: [
        "Alur 3 langkah praktis: Masuk akun UMI, unggah/cari barang, checkout COD & ulasan",
        "Dukungan Mode Gelap & Terang, animasi halus, serta wishlist interaktif",
        "Responsif di desktop & mobile, lengkap dengan Pusat Bantuan dan live di Vercel",
      ],
      en: [
        "Streamlined 3-step flow: UMI sign-in, browse/list items, COD checkout & reviews",
        "Dark & Light mode support, fluid animations, and interactive wishlist",
        "Responsive across desktop & mobile, complete with Help Center and deployed on Vercel",
      ],
    },
    tags: ["Tailwind CSS", "JavaScript", "Dark/Light UI", "Vercel"],
    year: "2026",
    mockupType: "transit",
    imageUrl: "/projects/rewear-umi.png",
    gallery: [
      {
        url: "/projects/rewear-umi.png",
        caption: {
          id: "Tampilan Utama Desktop — Hero & Identitas Visual UMI",
          en: "Desktop Hero View — UMI Green-Gold Brand Identity",
        },
      },
      {
        url: "/projects/rewear-umi-flow.png",
        caption: {
          id: "Bagian Alur & Fitur Marketplace Preloved Mahasiswa UMI",
          en: "Marketplace Flow & Feature Highlights Section",
        },
      },
      {
        url: "/projects/rewear-umi-mobile.png",
        caption: {
          id: "Tampilan Responsif Perangkat Mobile (390px) & Ringkasan Fitur",
          en: "Responsive Mobile Layout (390px) & Feature Summary",
        },
      },
    ],
    scene3dVariant: "octahedronGrid",
    demoUrl: "https://rewear-app-wheat.vercel.app/",
    repoUrl: "https://github.com/abrarmuh053-cpu/rewear-umi-app",
  },
  {
    id: "sistem-antrean-klinik",
    slug: "sistem-antrean-klinik",
    category: {
      id: "Desktop App · Java OOP",
      en: "Desktop App · Java OOP",
    },
    title: "Sistem Antrean Klinik — Java Swing & MySQL",
    subtitle: {
      id: "Aplikasi desktop manajemen pasien, dokter, dan antrean berbasis PBO & MVC",
      en: "OOP & MVC desktop app for clinic patient, doctor, and queue management",
    },
    description: {
      id: "Aplikasi desktop berbasis Java Swing & MySQL (NetBeans IDE) untuk mengelola data pasien, dokter, dan alur antrean klinik secara digital dengan hak akses Admin dan Petugas.",
      en: "A Java Swing & MySQL (NetBeans IDE) desktop application that digitizes clinic patient, doctor, and queue workflows with role-based Admin and Staff access.",
    },
    challenge: {
      id: "Pencatatan data pasien, jadwal dokter, dan nomor antrean klinik secara manual memakai buku rawan kesalahan catat, sulit dicari, dan memperlambat pelayanan.",
      en: "Manual paper-based logging of patients, doctors, and clinic queues is error-prone, hard to search, and slows down patient service.",
    },
    solution: {
      id: "Merancang sistem desktop berarsitektur MVC dengan konsep PBO lengkap (Abstraksi, Enkapsulasi, Inheritance, Polimorfisme, Generic List<E>, Exception Handling), database relasional MySQL via JDBC, serta autentikasi berbasis peran.",
      en: "Engineered an MVC desktop system applying full OOP principles (Abstraction, Encapsulation, Inheritance, Polymorphism, Generics List<E>, Exception Handling), relational MySQL persistence via JDBC, and role-based login.",
    },
    highlights: {
      id: [
        "Penerapan PBO lengkap: abstract class User, pewarisan Admin & Petugas, polimorfisme getRole(), serta List<E>",
        "CRUD terintegrasi MySQL via JDBC untuk tabel User, Pasien, Dokter, dan status Antrean (Menunggu → Dipanggil → Selesai)",
        "Dirancang dengan diagram UML (Use Case, Activity, Class Diagram) dan lolos Black Box Testing — Tugas Akhir PBO FIKOM UMI",
      ],
      en: [
        "Full OOP architecture: abstract User class, Admin & Staff inheritance, getRole() polymorphism, and generic List<E>",
        "MySQL CRUD via JDBC across User, Patient, Doctor, and Queue tables (Waiting → Called → Completed)",
        "Designed with UML diagrams (Use Case, Activity, Class Diagram) and verified via Black Box Testing — FIKOM UMI OOP Final Project",
      ],
    },
    tags: ["Java", "Java Swing", "MySQL", "JDBC", "MVC", "NetBeans"],
    year: "2026",
    mockupType: "academic",
    imageUrl: "/projects/antrian-klinik.png",
    gallery: [
      {
        url: "/projects/antrian-klinik.png",
        caption: {
          id: "Preview 4 Form GUI — Login, Dashboard, Data Pasien & Antrean",
          en: "4 GUI Forms Preview — Login, Dashboard, Patients & Queue",
        },
      },
      {
        url: "/projects/antrian-klinik-class.png",
        caption: {
          id: "Class Diagram UML — Konsep PBO & Relasi Controller",
          en: "UML Class Diagram — OOP Hierarchy & Controller Relations",
        },
      },
      {
        url: "/projects/antrian-klinik-usecase.png",
        caption: {
          id: "Use Case Diagram — Hak Akses Admin & Petugas",
          en: "Use Case Diagram — Admin & Staff Role Permissions",
        },
      },
      {
        url: "/projects/antrian-klinik-mvc.png",
        caption: {
          id: "Struktur Package MVC NetBeans IDE (Java Swing + JDBC)",
          en: "MVC Package Structure in NetBeans IDE (Java Swing + JDBC)",
        },
      },
    ],
    scene3dVariant: "torusKnot",
    reportUrl: "/projects/laporan-antrian-klinik.docx",
    reportLabel: {
      id: "Laporan Akhir (DOCX)",
      en: "Final Report (DOCX)",
    },
  },
];

// Dikosongkan agar tidak menampilkan testimoni fiktif.
// Bagian Testimoni otomatis tampil begitu ada testimoni asli ditambahkan ke array ini.
// Contoh struktur:
// {
//   id: "t1",
//   quote: { id: "Komentar asli...", en: "Original quote..." },
//   author: "Nama Asli",
//   role: { id: "Peran / Instansi", en: "Role / Organization" },
//   initials: "NA",
//   rating: 5,
// }
export const TESTIMONIALS: TestimonialItem[] = [];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-app",
    title: {
      id: "Pengembangan Website & Web App",
      en: "Website & Web App Development",
    },
    description: {
      id: "Membangun landing page, portofolio, maupun aplikasi web responsif dengan tampilan bersih dan dukungan mode gelap/terang.",
      en: "Building responsive landing pages, portfolios, and web applications with clean layouts and dark/light mode support.",
    },
    stack: ["Next.js", "React", "Tailwind CSS"],
    status: { id: "Terbuka", en: "Open" },
  },
  {
    id: "desktop-java",
    title: {
      id: "Aplikasi Desktop Java & Database",
      en: "Java Desktop & Database Apps",
    },
    description: {
      id: "Perancangan aplikasi desktop berbasis Java Swing dengan prinsip PBO, struktur MVC, dan penyimpanan data MySQL via JDBC.",
      en: "Designing Java Swing desktop apps built with OOP principles, MVC architecture, and MySQL persistence via JDBC.",
    },
    stack: ["Java Swing", "MVC", "MySQL", "JDBC"],
    status: { id: "Terbuka", en: "Open" },
  },
  {
    id: "ui-slicing",
    title: {
      id: "Implementasi UI & Konversi Figma ke Kode",
      en: "UI Implementation & Figma to Code",
    },
    description: {
      id: "Menerjemahkan rancangan desain Figma menjadi komponen web modern yang rapi, responsif, dan dilengkapi transisi halus.",
      en: "Translating Figma designs into clean, responsive modern web components enhanced with fluid transitions.",
    },
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    status: { id: "Terbuka", en: "Open" },
  },
  {
    id: "collab-intern",
    title: {
      id: "Magang, Riset Kampus & Tim Hackathon",
      en: "Internships, Campus Research & Hackathons",
    },
    description: {
      id: "Terbuka untuk kesempatan magang, proyek riset kampus, tugas kelompok lintas disiplin, maupun kolaborasi tim pengembangan.",
      en: "Open to internship opportunities, campus research builds, multidisciplinary team projects, and engineering collaborations.",
    },
    stack: ["Git", "Kolaborasi Tim", "Frontend / Full-Stack"],
    status: { id: "Diskusi", en: "Let's Talk" },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: { id: "Diskusi", en: "Talk" },
    description: {
      id: "Ceritakan tujuan, referensi visual, dan batasan waktu secara singkat agar arah pengerjaan jelas sejak awal.",
      en: "Share your goal, visual references, and timeline so we align from day one.",
    },
  },
  {
    number: "02",
    title: { id: "Rencana", en: "Plan" },
    description: {
      id: "Menyusun struktur halaman atau arsitektur sistem, skema database, serta daftar fitur inti.",
      en: "Outline page structure or system architecture, database schema, and core deliverables.",
    },
  },
  {
    number: "03",
    title: { id: "Bangun", en: "Build" },
    description: {
      id: "Pengembangan bertahap dengan update rutin agar progres bisa langsung ditinjau dan disesuaikan.",
      en: "Iterative development with regular previews so progress can be reviewed early.",
    },
  },
  {
    number: "04",
    title: { id: "Luncurkan", en: "Ship" },
    description: {
      id: "Pengujian fungsi, pengecekan responsivitas, dokumentasi singkat, dan serah terima kode yang rapi.",
      en: "Functional testing, responsive QA, brief documentation, and clean code handover.",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: {
      id: "Siapa Muh. Maulana Abrar dan apa fokus utamanya?",
      en: "Who is Muh. Maulana Abrar and what do you focus on?",
    },
    answer: {
      id: "Saya mahasiswa Program Studi Teknik Informatika di Fakultas Ilmu Komputer (FIKOM), Universitas Muslim Indonesia (UMI) Makassar, dengan fokus pada pengembangan web modern, aplikasi desktop Java & MySQL, serta antarmuka interaktif.",
      en: "I am an Informatics undergraduate at the Faculty of Computer Science (FIKOM), Universitas Muslim Indonesia (UMI) Makassar, focused on modern web development, Java & MySQL desktop apps, and interactive UI.",
    },
  },
  {
    id: "f2",
    question: {
      id: "Teknologi apa yang paling sering digunakan?",
      en: "What stack do you use most often?",
    },
    answer: {
      id: "Untuk pengembangan web saya memakai Next.js, TypeScript, React, Tailwind CSS, dan Framer Motion; untuk aplikasi desktop & basis data saya menggunakan Java, Java Swing, MySQL, serta JDBC dengan arsitektur MVC.",
      en: "For web development I use Next.js, TypeScript, React, Tailwind CSS, and Framer Motion; for desktop apps and databases I use Java, Java Swing, MySQL, and JDBC with MVC architecture.",
    },
  },
  {
    id: "f3",
    question: {
      id: "Apakah terbuka untuk proyek kolaborasi atau magang?",
      en: "Are you open to collaborations or internships?",
    },
    answer: {
      id: "Tentu! Saya terbuka untuk peluang magang, proyek web skala kecil, konversi desain Figma ke kode, pengembangan aplikasi desktop Java, maupun kerja sama tim kampus dan hackathon.",
      en: "Yes! I'm open to internship opportunities, small web builds, Figma-to-code implementation, Java desktop apps, campus collaborations, and hackathon teams.",
    },
  },
  {
    id: "f4",
    question: {
      id: "Bagaimana cara tercepat untuk menghubungi saya?",
      en: "What is the fastest way to reach you?",
    },
    answer: {
      id: "Anda dapat langsung mengisi formulir kontak di bagian bawah halaman atau menghubungi melalui WhatsApp, email abrarmuh053@gmail.com, LinkedIn, maupun Instagram @mhmmadabrar13.",
      en: "You can submit the contact form at the bottom of the page or reach out directly via WhatsApp, email abrarmuh053@gmail.com, LinkedIn, or Instagram @mhmmadabrar13.",
    },
  },
];

export interface TimelineItem {
  period: string;
  title: Localized<string>;
  description: Localized<string>;
  tag: Localized<string>;
}

export const TIMELINE: TimelineItem[] = [
  {
    period: "2024",
    title: {
      id: "Mulai Kuliah S1 Teknik Informatika",
      en: "Started B.Sc. in Informatics",
    },
    description: {
      id: "Bergabung di Fakultas Ilmu Komputer (FIKOM), Universitas Muslim Indonesia (UMI), Makassar dan mendalami dasar pemrograman, algoritma, serta basis data.",
      en: "Joined the Faculty of Computer Science (FIKOM) at Universitas Muslim Indonesia (UMI), Makassar, focusing on programming fundamentals, algorithms, and databases.",
    },
    tag: { id: "Pendidikan", en: "Education" },
  },
  {
    period: "Apr 2026",
    title: {
      id: "Sistem Antrean Klinik (Tugas Akhir PBO)",
      en: "Clinic Queue System (OOP Final Project)",
    },
    description: {
      id: "Membangun aplikasi desktop Java Swing & MySQL (NetBeans IDE) berarsitektur MVC dengan konsep PBO lengkap, diagram UML, dan Black Box Testing.",
      en: "Built a Java Swing & MySQL (NetBeans IDE) desktop application using MVC architecture, full OOP concepts, UML diagrams, and Black Box Testing.",
    },
    tag: { id: "Java · MySQL", en: "Java · MySQL" },
  },
  {
    period: "Okt 2026",
    title: {
      id: 'Seminar IT — "The Future Of Hologram Technology"',
      en: 'IT Seminar — "The Future Of Hologram Technology"',
    },
    description: {
      id: "Mengikuti Seminar IT yang diselenggarakan FIKOM UMI dengan sertifikat resmi No.533/c.13/FIK-UMI/X/2026.",
      en: "Attended the FIKOM UMI IT Seminar with verified certificate No.533/c.13/FIK-UMI/X/2026.",
    },
    tag: { id: "Sertifikat", en: "Certificate" },
  },
  {
    period: "Des 2026",
    title: {
      id: "ReWear UMI & Portofolio Live di Vercel",
      en: "ReWear UMI & Portfolio Live on Vercel",
    },
    description: {
      id: "Meluncurkan marketplace preloved kampus ReWear UMI dan membangun portofolio interaktif monokrom terhubung langsung ke GitHub & Vercel.",
      en: "Shipped the ReWear UMI campus preloved marketplace and launched this monochrome interactive portfolio connected live to GitHub & Vercel.",
    },
    tag: { id: "Web · Live", en: "Web · Live" },
  },
];

export const ABOUT_COPY = {
  eyebrow: { id: "TENTANG SAYA", en: "ABOUT" },
  roles: [
    {
      title: { id: "Web & Antarmuka Interaktif", en: "Web & Interactive UI" },
      detail: {
        id: "Membangun aplikasi web responsif seperti ReWear UMI dengan perhatian pada keterbacaan, performa, dan transisi yang halus.",
        en: "Building responsive web applications like ReWear UMI with attention to clarity, performance, and smooth transitions.",
      },
      tag: { id: "Fokus Web", en: "Web Focus" },
    },
    {
      title: { id: "Mahasiswa Teknik Informatika", en: "Informatics Undergraduate" },
      detail: {
        id: "FIKOM Universitas Muslim Indonesia (UMI), Makassar — mendalami PBO Java, MySQL, rekayasa perangkat lunak, & kolaborasi Git.",
        en: "FIKOM Universitas Muslim Indonesia (UMI), Makassar — studying Java OOP, MySQL, software engineering, & Git workflows.",
      },
      tag: { id: "2024 – Sekarang", en: "2024 – Present" },
    },
  ],
};

export const METRICS_COPY = {
  eyebrow: { id: "DATA & AKTIVITAS", en: "ACTIVITY & FACTS" },
  headline: {
    id: "Data nyata, langsung terverifikasi.",
    en: "Real data, directly verified.",
  },
  subtitle: {
    id: "Seluruh angka repository dan kontribusi ditarik langsung dari profil GitHub @abrarmuh053-cpu, dipadukan dengan karya dan sertifikat yang sudah terdokumentasi.",
    en: "Repository and contribution numbers are fetched live from @abrarmuh053-cpu on GitHub, alongside documented projects and verified certificates.",
  },
  academicCard: {
    label: { id: "PROFIL AKADEMIK", en: "ACADEMIC PROFILE" },
    rows: [
      { label: { id: "Institusi", en: "Institution" }, value: "FIKOM UMI" },
      {
        label: { id: "Program Studi", en: "Program" },
        value: { id: "Teknik Informatika", en: "Informatics" },
      },
      { label: { id: "Angkatan", en: "Batch" }, value: "2024" },
      { label: { id: "Fokus", en: "Focus" }, value: "Web · Java · MySQL" },
    ],
  },
};

// Tambahkan sertifikat asli baru di sini kapan saja (tampilan otomatis berubah dari Featured Card ke grid).
export const CERTIFICATES: CertificateItem[] = [
  {
    id: "fikom-umi-hologram-2026",
    title: {
      id: 'Seminar IT — "The Future Of Hologram Technology"',
      en: 'IT Seminar — "The Future Of Hologram Technology"',
    },
    issuer: "FIKOM UMI · Universitas Muslim Indonesia",
    date: "31 Okt 2026",
    credentialId: "No.533/c.13/FIK-UMI/X/2026",
    category: "Peserta · Seminar IT",
    imageUrl: "/certificates/fikom-umi-hologram-2026.jpg",
    pdfUrl: "/certificates/fikom-umi-hologram-2026.pdf",
    description: {
      id: "Sertifikat penghargaan sebagai Peserta dalam kegiatan Seminar IT Fakultas Ilmu Komputer Universitas Muslim Indonesia bertema The Future Of Hologram Technology.",
      en: "Certificate of participation in the IT Seminar hosted by the Faculty of Computer Science, Universitas Muslim Indonesia, themed The Future Of Hologram Technology.",
    },
  },
];

// Skeleton kosong (level 0) saat data live GitHub sedang dimuat — tidak menampilkan angka/pola palsu.
export const EMPTY_CONTRIBUTIONS: ContributionDay[] = (() => {
  const days: ContributionDay[] = [];
  const totalDays = 52 * 7;
  for (let i = 0; i < totalDays; i++) {
    days.push({
      date: `empty-${i}`,
      labelId: "Memuat aktivitas GitHub...",
      labelEn: "Loading GitHub activity...",
      count: 0,
      level: 0,
    });
  }
  return days;
})();
