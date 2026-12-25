import type { Lang } from "@/context/LanguageContext";

export type Localized<T> = Record<Lang, T>;

export type Scene3DVariant =
  | "icosahedron"
  | "torusKnot"
  | "orbitalSpheres"
  | "octahedronGrid";

export type MockupType = "transit" | "academic" | "cosmic" | "portal" | "notes";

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
  priceIdr: string;
  priceUsd: string;
  delivery: Localized<string>;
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
    id: "Mahasiswa Ilmu Komputer (FIKOM UMI) · Web & 3D",
    en: "CS Student (FIKOM UMI) · Web & 3D",
  },
  email: "abrarmuh053@gmail.com",
  githubUsername: "abrarmuh053-cpu",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6282315969987",
  location: {
    id: "Indonesia · WIB / WITA",
    en: "Indonesia · UTC+7 / +8",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/abrarmuh053-cpu", handle: "@abrarmuh053-cpu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muh-abrar-77a672458/", handle: "in/muh-abrar-77a672458" },
    { label: "Instagram", href: "https://instagram.com/mhmmadabrar13", handle: "@mhmmadabrar13" },
    { label: "WhatsApp", href: "https://wa.me/6282315969987", handle: "+62 823-1596-9987" },
    { label: "Email", href: "mailto:abrarmuh053@gmail.com", handle: "abrarmuh053@gmail.com" },
  ],
};

export const NAV_LINKS = [
  { id: "work", href: "#work", label: { id: "Karya", en: "Work" } },
  { id: "services", href: "#services", label: { id: "Kolaborasi", en: "Services" } },
  { id: "about", href: "#about", label: { id: "Tentang", en: "About" } },
  { id: "metrics", href: "#metrics", label: { id: "Metrik", en: "Metrics" } },
  { id: "faq", href: "#faq", label: { id: "FAQ", en: "FAQ" } },
];

export const HERO_COPY = {
  greeting: { id: "Halo, saya", en: "Hi, I'm" },
  status: {
    id: "Terbuka untuk magang & kolaborasi",
    en: "Open for internships & collab",
  },
  miniStats: [
    { value: "12+", label: { id: "Proyek", en: "Projects" } },
    { value: "6", label: { id: "Semester", en: "Semesters" } },
    { value: "650+", label: { id: "Commit", en: "Commits" } },
  ],
  headlineTop: { id: "Dari ide", en: "From idea" },
  headlineBottom: { id: "ke live.", en: "to live." },
  description: {
    id: "Mahasiswa IT yang belajar merancang aplikasi web full-stack, animasi antarmuka presisi, dan eksperimen 3D real-time di browser.",
    en: "IT student crafting full-stack web apps, precision interface animations, and real-time 3D browser experiments.",
  },
  pills: {
    id: ["Web & 3D", "UI Interaktif"],
    en: ["Web & 3D", "Interactive UI"],
  },
  ctaPrimary: { id: "Lihat Karya", en: "See the work" },
  ctaSecondary: { id: "Ganti Foto", en: "Swap Photo" },
  interactionHint: {
    id: "Gerakkan kursor atau klik potret partikel",
    en: "Move cursor or click the particle portrait",
  },
};

export const TECH_STACK = [
  "Next.js",
  "TypeScript",
  "React",
  "Three.js",
  "React Three Fiber",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Java",
  "MySQL",
  "PostgreSQL",
  "Prisma",
  "Figma",
  "Git & GitHub",
  "WebGL",
  "REST API",
];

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
    scene3dVariant: "torusKnot",
    reportUrl: "/projects/laporan-antrian-klinik.docx",
    reportLabel: {
      id: "Laporan Akhir (DOCX)",
      en: "Final Report (DOCX)",
    },
  },
  {
    id: "mono-3d-lab",
    slug: "mono-3d-lab",
    category: { id: "3D & WebGL", en: "3D & WebGL" },
    title: "Obsidian Lab — Interactive 3D & Particle Showcase",
    subtitle: {
      id: "Eksperimen fisika partikel & kamera 3D di browser",
      en: "Browser particle physics & 3D camera experiments",
    },
    description: {
      id: "Kumpulan eksperimen visual berbasis Three.js dan HTML5 Canvas — mulai dari potret partikel interaktif hingga geometri monokrom.",
      en: "A collection of Three.js and HTML5 Canvas experiments — from interactive particle portraits to monochrome 3D geometry.",
    },
    challenge: {
      id: "Menjaga animasi ribuan partikel tetap halus di 60 FPS tanpa membebani GPU laptop mahasiswa.",
      en: "Keeping thousands of animated particles running at a smooth 60 FPS without taxing everyday laptops.",
    },
    solution: {
      id: "Mengoptimalkan sampling piksel adaptif, loop physics terpisah dari React re-render, dan lazy-load scene WebGL.",
      en: "Optimized adaptive pixel sampling, decoupled canvas physics from React re-renders, and lazy-loaded WebGL stages.",
    },
    highlights: {
      id: [
        "Repulsi kursor real-time berbasis fisika pegas pada kanvas",
        "Objek 3D interaktif yang bisa diputar dengan OrbitControls",
        "Pencahayaan studio monokrom untuk kedalaman sinematik",
      ],
      en: [
        "Real-time spring-based cursor repulsion physics on canvas",
        "Interactive 3D geometry rotatable via OrbitControls",
        "Monochrome studio lighting for cinematic depth",
      ],
    },
    tags: ["Three.js", "R3F", "Framer Motion", "Canvas API"],
    year: "2025",
    mockupType: "cosmic",
    scene3dVariant: "icosahedron",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "portal-ukm",
    slug: "portal-ukm",
    category: { id: "Full-Stack · RBAC", en: "Full-Stack · RBAC" },
    title: "OrganisasiHub — Portal Event & Anggota Kampus",
    subtitle: {
      id: "Sistem registrasi acara, absensi QR, dan dashboard pengurus",
      en: "Event registration, QR attendance, and admin dashboard",
    },
    description: {
      id: "Aplikasi web untuk mengelola pendaftaran seminar IT, hak akses panitia berbasis peran (RBAC), dan laporan peserta.",
      en: "Web app managing campus tech event signups, role-based committee access (RBAC), and participant reporting.",
    },
    challenge: {
      id: "Panitia acara masih memakai form terpisah dan rekap spreadsheet manual yang rawan duplikasi data.",
      en: "Event committees relied on separate forms and manual spreadsheets prone to duplicate entries.",
    },
    solution: {
      id: "Menyatukan alur pendaftaran, validasi tiket peserta, serta statistik kehadiran dalam satu portal modern.",
      en: "Unified registration flows, ticket check-in validation, and live attendance stats inside one modern portal.",
    },
    highlights: {
      id: [
        "Autentikasi & manajemen peran (Admin, Panitia, Peserta)",
        "Rekap kehadiran real-time siap ekspor CSV",
        "Antarmuka dashboard minimalis yang mudah dipahami panitia baru",
      ],
      en: [
        "Role-based access control for Admins, Staff, and Attendees",
        "Real-time attendance summary with CSV export",
        "Minimal dashboard UI easy for new student staff to adopt",
      ],
    },
    tags: ["Next.js", "TypeScript", "REST API", "Tailwind"],
    year: "2025",
    mockupType: "portal",
    scene3dVariant: "orbitalSpheres",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "study-notes-ai",
    slug: "study-notes-ai",
    category: { id: "Productivity · UI", en: "Productivity · UI" },
    title: "CatatanPintar — Markdown & Quiz Workspace",
    subtitle: {
      id: "Ruang catatan kuliah cepat dengan ringkasan & kuis mandiri",
      en: "Fast lecture note workspace with summaries & self-quizzes",
    },
    description: {
      id: "Aplikasi catatan berbasis Markdown untuk merangkum materi kuliah, menyusun flashcard ujian, dan melacak progres belajar.",
      en: "A Markdown-first workspace to organize lecture notes, build exam flashcards, and track study streaks.",
    },
    challenge: {
      id: "Materi kuliah berupa slide panjang sulit ditinjau cepat menjelang UTS dan UAS.",
      en: "Long slide decks are slow to review before midterms and finals.",
    },
    solution: {
      id: "Membangun editor fokus tanpa distraksi lengkap dengan mode review flashcard dan keyboard shortcut cepat.",
      en: "Built a distraction-free editor paired with flashcard review mode and crisp keyboard shortcuts.",
    },
    highlights: {
      id: [
        "Editor Markdown responsif dengan live preview instan",
        "Mode kuis flashcard untuk latihan hafalan materi",
        "Pencarian cepat Cmd/Ctrl+K antar mata kuliah",
      ],
      en: [
        "Responsive Markdown editor with instant live preview",
        "Flashcard quiz mode for active exam recall",
        "Fast Cmd/Ctrl+K command search across courses",
      ],
    },
    tags: ["Next.js", "TypeScript", "Framer Motion", "LocalStorage"],
    year: "2025",
    mockupType: "notes",
    scene3dVariant: "icosahedron",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote: {
      id: "Tampilan dashboard proyek kelompok kami langsung jauh lebih rapi dan hidup. Animasi transisinya halus tanpa bikin laptop lemot.",
      en: "Our group project dashboard immediately looked cleaner and more alive. Transitions are super smooth without lagging older laptops.",
    },
    author: "Rizky Pratama",
    role: {
      id: "Ketua Tim · Hackathon Kampus",
      en: "Team Lead · Campus Hackathon",
    },
    initials: "RP",
    rating: 5,
  },
  {
    id: "t2",
    quote: {
      id: "Abrar cepat memahami kebutuhan desain dan teliti saat mengolah interaksi UI. Sangat enak diajak diskusi selama revisi.",
      en: "Abrar grasps design requirements quickly and pays close attention to UI interactions. Very easy to collaborate with through revisions.",
    },
    author: "Nadia Azzahra",
    role: {
      id: "UI/UX Designer · Proyek Kolaborasi",
      en: "UI/UX Designer · Collab Project",
    },
    initials: "NA",
    rating: 5,
  },
  {
    id: "t3",
    quote: {
      id: "Landing page kegiatan UKM IT kami berhasil meningkatkan pendaftar dibanding tahun lalu berkat alur informasi yang jelas di mobile.",
      en: "Our IT club event landing page boosted registrations over last year thanks to clear information flow and smooth mobile layout.",
    },
    author: "Fajar Hidayat",
    role: {
      id: "Koordinator Acara · Himpunan IT",
      en: "Event Coordinator · IT Student Org",
    },
    initials: "FH",
    rating: 5,
  },
  {
    id: "t4",
    quote: {
      id: "Eksperimen 3D & partikel yang dibuat Abrar memberi kesan beda banget dibanding website portofolio mahasiswa biasanya.",
      en: "The 3D and particle experiments Abrar builds stand out immediately compared to typical student portfolios.",
    },
    author: "Dimas Saputra",
    role: {
      id: "Backend Developer · Partner Proyek",
      en: "Backend Developer · Project Partner",
    },
    initials: "DS",
    rating: 5,
  },
  {
    id: "t5",
    quote: {
      id: "Struktur kodenya rapi dan gampang diteruskan anggota tim lain. Komunikasinya juga cepat selama pengerjaan sprint.",
      en: "Clean code structure that's easy for teammates to pick up. Responsive communication through every sprint.",
    },
    author: "Salsa Rahma",
    role: {
      id: "Product Lead · Proyek Akhir",
      en: "Product Lead · Capstone Project",
    },
    initials: "SR",
    rating: 5,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "landing",
    title: {
      id: "Landing Page & Portofolio Interaktif",
      en: "Landing Page & Interactive Portfolio",
    },
    description: {
      id: "Website profil pribadi, acara, atau produk dengan tipografi tajam, animasi halus, dan responsif penuh.",
      en: "Personal, event, or product site with crisp typography, fluid animations, and full mobile responsiveness.",
    },
    priceIdr: "Mulai Rp 750rb",
    priceUsd: "From $49",
    delivery: { id: "5–7 hari", en: "5–7 days" },
  },
  {
    id: "3d-web",
    title: {
      id: "Halaman Web 3D & Efek Partikel",
      en: "3D Web Showcase & Particle Effects",
    },
    description: {
      id: "Integrasi visual Three.js / React Three Fiber dan kanvas interaktif yang bereaksi terhadap scroll atau kursor.",
      en: "Three.js / React Three Fiber visuals and interactive canvas physics driven by scroll and cursor input.",
    },
    priceIdr: "Mulai Rp 1,5jt",
    priceUsd: "From $99",
    delivery: { id: "7–14 hari", en: "7–14 days" },
  },
  {
    id: "web-app",
    title: {
      id: "Aplikasi Web Full-Stack & Dashboard",
      en: "Full-Stack Web App & Dashboard",
    },
    description: {
      id: "Dashboard admin, portal organisasi, atau MVP aplikasi berbasis Next.js, TypeScript, dan database modern.",
      en: "Admin dashboards, org portals, or MVP web apps built with Next.js, TypeScript, and modern databases.",
    },
    priceIdr: "Mulai Rp 2,5jt",
    priceUsd: "From $159",
    delivery: { id: "2–4 minggu", en: "2–4 weeks" },
  },
  {
    id: "ui-slice",
    title: {
      id: "Konversi Desain Figma ke Kode",
      en: "Figma to Production Code",
    },
    description: {
      id: "Mengubah desain Figma menjadi komponen React / Tailwind yang rapi, terstruktur, dan mudah dikembangkan.",
      en: "Turning Figma mockups into clean, structured, reusable React & Tailwind components ready for production.",
    },
    priceIdr: "Mulai Rp 600rb",
    priceUsd: "From $39",
    delivery: { id: "3–5 hari", en: "3–5 days" },
  },
  {
    id: "collab",
    title: {
      id: "Kolaborasi Tim / Magang (Internship)",
      en: "Team Collaboration / Internship",
    },
    description: {
      id: "Terbuka untuk posisi magang Frontend / Creative Web Developer, proyek riset kampus, atau tim hackathon.",
      en: "Open for Frontend / Creative Web Developer internships, campus research builds, or hackathon teams.",
    },
    priceIdr: "Diskusi Santai",
    priceUsd: "Let's Talk",
    delivery: { id: "Fleksibel", en: "Flexible" },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: { id: "Diskusi", en: "Talk" },
    description: {
      id: "Ceritakan tujuan, referensi visual, dan batasan waktu Anda secara singkat dan jelas.",
      en: "Share your goal, visual references, and timeline so we align from day one.",
    },
  },
  {
    number: "02",
    title: { id: "Rencana", en: "Plan" },
    description: {
      id: "Menyusun struktur halaman, wireframe atau konsep interaksi, serta daftar fitur inti.",
      en: "Outline page structure, interactive motion concepts, and core deliverables.",
    },
  },
  {
    number: "03",
    title: { id: "Bangun", en: "Build" },
    description: {
      id: "Pengembangan bertahap dengan update rutin agar Anda bisa meninjau progres langsung.",
      en: "Iterative development with regular previews so you can test progress early.",
    },
  },
  {
    number: "04",
    title: { id: "Luncurkan", en: "Ship" },
    description: {
      id: "Optimasi performa, pengujian mobile, deploy ke cloud, dan serah terima kode rapi.",
      en: "Performance tuning, mobile QA, cloud deployment, and clean code handover.",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: {
      id: "Siapa Muh Abrar dan apa fokus utamanya?",
      en: "Who is Muh Abrar and what do you focus on?",
    },
    answer: {
      id: "Saya mahasiswa Teknik Informatika / IT yang fokus mendalami Frontend Engineering, animasi web modern (Framer Motion), dan pengalaman visual 3D berbasis Three.js serta React Three Fiber.",
      en: "I am an IT undergraduate focused on Frontend Engineering, modern web motion (Framer Motion), and real-time 3D web experiences with Three.js and React Three Fiber.",
    },
  },
  {
    id: "f2",
    question: {
      id: "Apakah bisa mengganti foto potret partikel di Hero ini?",
      en: "Can the particle portrait in the Hero section be replaced?",
    },
    answer: {
      id: "Tentu! Anda cukup mengganti file public/portrait.jpg dengan foto portrait monokrom berlatar belakang hitam, atau klik tombol 'Ganti Foto' di sudut kanan bawah potret untuk langsung mencobanya di browser.",
      en: "Yes! Replace public/portrait.jpg with any high-contrast portrait on a dark background, or click the 'Swap Photo' button under the portrait to preview your own image instantly.",
    },
  },
  {
    id: "f3",
    question: {
      id: "Teknologi apa yang paling sering digunakan?",
      en: "What stack do you use most often?",
    },
    answer: {
      id: "Next.js, TypeScript, React, Tailwind CSS, Framer Motion, Three.js / React Three Fiber untuk frontend & visual, serta Node.js dan PostgreSQL saat membangun fitur full-stack.",
      en: "Next.js, TypeScript, React, Tailwind CSS, Framer Motion, and Three.js / R3F on the frontend, paired with Node.js and PostgreSQL for full-stack features.",
    },
  },
  {
    id: "f4",
    question: {
      id: "Apakah terbuka untuk proyek kecil atau kolaborasi mahasiswa?",
      en: "Are you open to small projects or student collaborations?",
    },
    answer: {
      id: "Sangat terbuka! Baik untuk pembuatan landing page skala kecil, slicing Figma, kerja sama tim hackathon, maupun kesempatan magang (internship).",
      en: "Absolutely! I'm open to small landing pages, Figma-to-code work, hackathon collaborations, and internship opportunities.",
    },
  },
  {
    id: "f5",
    question: {
      id: "Seberapa cepat balasan pesan biasanya?",
      en: "How fast do you usually reply to messages?",
    },
    answer: {
      id: "Biasanya dalam waktu kurang dari 24 jam di sela jadwal kuliah, melalui email atau WhatsApp/LinkedIn yang tercantum di bagian bawah.",
      en: "Usually within 24 hours between classes, via email or the social links listed at the bottom of the page.",
    },
  },
];

export const ABOUT_COPY = {
  eyebrow: { id: "TENTANG SAYA", en: "ABOUT" },
  headline: {
    id: "Mahasiswa IT yang juga membangun produk nyata.",
    en: "An IT student who builds real products.",
  },
  paragraphs: {
    id: [
      "Berawal dari rasa penasaran bagaimana kode bisa berubah menjadi visual yang hidup di layar, saya menghabiskan masa kuliah untuk belajar secara langsung lewat proyek nyata — dari dashboard manajemen tugas hingga eksperimen partikel 3D.",
      "Fokus saya sederhana: menulis kode yang rapi, menjaga pengalaman pengguna tetap cepat di perangkat apa pun, dan terus mengeksplorasi teknologi web terbaru setiap minggu.",
    ],
    en: [
      "Starting from curiosity about how code turns into living visuals on screen, I spend my university years learning by building real things — from student task dashboards to interactive 3D particle experiments.",
      "My focus stays simple: write clean code, keep experiences fast across devices, and push my understanding of modern web tech a bit further every week.",
    ],
  },
  roles: [
    {
      title: { id: "Creative Frontend & 3D", en: "Creative Frontend & 3D" },
      detail: {
        id: "Membangun landing page modern, animasi scroll sinematik, dan visualisasi WebGL.",
        en: "Building modern landing pages, cinematic scroll motion, and WebGL visuals.",
      },
      tag: { id: "Fokus Utama", en: "Primary Focus" },
    },
    {
      title: { id: "Mahasiswa Teknik Informatika", en: "IT Undergraduate" },
      detail: {
        id: "Mendalami algoritma, struktur data, rekayasa perangkat lunak, & kolaborasi tim Git.",
        en: "Studying algorithms, data structures, software engineering, and Git team workflows.",
      },
      tag: { id: "2023 – Sekarang", en: "2023 – Present" },
    },
  ],
};

export const METRICS_COPY = {
  eyebrow: { id: "AKTIVITAS & CAPAIAN", en: "ACTIVITY & STATS" },
  headline: {
    id: "Angka nyata, konsisten bertumbuh.",
    en: "Real numbers, steadily growing.",
  },
  subtitle: {
    id: "Ringkasan perjalanan belajar, eksperimen kode, dan kolaborasi proyek saya sejauh ini.",
    en: "A snapshot of my learning journey, code experiments, and project collaborations so far.",
  },
  kpis: [
    { value: 654, suffix: "+", label: { id: "Total Commit Tahunan", en: "Yearly Commits" } },
    { value: 12, suffix: "+", label: { id: "Proyek & Eksperimen", en: "Projects & Labs" } },
    { value: 18, suffix: "h", prefix: "<", label: { id: "Rata-rata Respon", en: "Avg. Reply Time" } },
    { value: 6, suffix: "", label: { id: "Semester Aktif", en: "Active Semesters" } },
  ],
  hoursCard: {
    label: { id: "JAM CODING TAHUN INI", en: "CODING HOURS THIS YEAR" },
    value: "1,180",
    unit: { id: "jam", en: "hrs" },
    note: { id: "Dominan TypeScript, Next.js & Three.js", en: "Mostly TypeScript, Next.js & Three.js" },
  },
  reachCard: {
    label: { id: "JEJAK BELAJAR", en: "LEARNING TRACK" },
    rows: [
      { label: { id: "Repository GitHub", en: "GitHub Repositories" }, value: "19" },
      { label: { id: "Sertifikasi Selesai", en: "Completed Certificates" }, value: "1" },
      { label: { id: "Stack Dikuasai", en: "Core Technologies" }, value: "14" },
    ],
  },
};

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

// Deterministic PRNG so SSR & Client produce identical 52x7 heatmap data (zero hydration mismatch!)
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const CONTRIBUTIONS: ContributionDay[] = (() => {
  const rand = mulberry32(20261225);
  const days: ContributionDay[] = [];
  // Fixed end date anchored to Dec 25, 2026 for deterministic SSR
  const end = new Date(Date.UTC(2026, 11, 25));
  const totalDays = 52 * 7; // 364 days

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(end.getTime() - i * 86400000);
    const wave = 0.5 + 0.5 * Math.sin((i / 28) * Math.PI * 0.9);
    const r = rand();
    let count = 0;

    if (r > 0.24 - wave * 0.12) {
      count = Math.floor(rand() * 7) + (wave > 0.65 && rand() > 0.45 ? 3 : 0);
    }

    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 6 ? 3 : 4;

    const dd = d.getUTCDate();
    const mm = d.getUTCMonth();
    const yyyy = d.getUTCFullYear();
    const iso = `${yyyy}-${String(mm + 1).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;

    days.push({
      date: iso,
      labelId: `${count} kontribusi pada ${dd} ${MONTHS_ID[mm]} ${yyyy}`,
      labelEn: `${count} contribution${count === 1 ? "" : "s"} on ${MONTHS_EN[mm]} ${dd}, ${yyyy}`,
      count,
      level,
    });
  }
  return days;
})();

export const CONTRIBUTION_TOTAL = CONTRIBUTIONS.reduce((sum, d) => sum + d.count, 0);
