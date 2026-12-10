import type { ProjectCategory } from '../types'

export type Lang = 'id' | 'en'

type CategoryLabels = Record<ProjectCategory, string>

/**
 * UI strings for both languages. `en` is typed as UiStrings so a missing or
 * extra key is a TypeScript error — the two languages can never drift apart.
 */
const id = {
  // Navigation / chrome
  navAria: 'Navigasi utama',
  skipLink: 'Lewati ke konten',
  menuOpen: 'Buka menu',
  menuClose: 'Tutup menu',
  logoAria: 'AH Andika. — kembali ke atas',
  navItems: [
    { id: 'arsitektur', label: 'Arsitektur' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'proyek', label: 'Proyek' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'ai', label: 'AI' },
    { id: 'pengalaman', label: 'Pengalaman' },
    { id: 'kontak', label: 'Kontak' },
  ],
  ctaContact: 'Hubungi Saya',
  demoLabel: 'Live Demo',
  demoSuffix: '(buka di tab baru)',
  langAria: 'Ganti bahasa',
  langId: 'ID',
  langEn: 'EN',

  // Theme toggle
  themeSystem: 'Ikuti sistem',
  themeLight: 'Mode terang',
  themeAriaSystem: 'Tema: Ikuti sistem. Klik untuk mengganti.',
  themeAriaLight: 'Tema: Mode terang. Klik untuk mengganti.',
  themeDark: 'Mode gelap',
  themeAriaDark: 'Tema: Mode gelap. Klik untuk mengganti.',

  // Hero
  greeting: 'Halo, saya',
  greetingElectric: 'Halo, saya',
  heroRoleElectric: 'Full Stack Developer & AI Enthusiast',
  heroHeadlineElectric: 'Mengubah ide menjadi pengalaman digital.',
  viewWork: 'Lihat Proyek',
  viewWorkElectric: 'Explore My Work',
  downloadCv: 'Download CV',
  downloadCvAria: 'Download CV — Andika Tri Handoyo (PDF)',
  socialsAria: 'Tautan sosial',
  heroVisualStatus: 'Membangun solusi yang lebih cerdas',

  // Before / after hero
  compareAria: 'Geser untuk membandingkan sebelum dan sesudah',
  compareBefore: 'Before',
  compareAfter: 'After',
  compareHint: 'Geser · tarik untuk membandingkan',
  compareBeforeTitle: 'Manual & tersebar',
  compareAfterTitle: 'Satu alur, dibantu AI',
  compareBeforeNote: 'Pesan dari banyak kanal tersebar di dashboard terpisah.',
  compareAfterNote: 'Semua kanal menyatu dalam satu inbox dengan balasan AI.',
  compareChannel: 'Semua kanal',
  compareInboxTitle: 'Unified inbox',
  compareAiLive: 'AI aktif',
  compareMsg1: 'Halo, stok masih tersedia?',
  compareMsg2: 'Bisa kirim ke Jakarta?',
  compareAiReplyText: 'Stok tersedia — siap kirim hari ini.',
  compareBeforeBadge: '6 dashboard',
  compareAfterBadge: '1 inbox',
  compareMissed: '3 terlewat',

  // Exploded view
  explodedEyebrow: 'Exploded View',
  explodedTitle: 'Arsitektur di Balik Layar',
  explodedDesc:
    'Setiap produk yang saya bangun tersusun dari lapisan yang saling terhubung. Pisahkan lapisannya untuk melihat cara kerjanya.',
  explodedToggle: 'Pisahkan lapisan',
  explodedAssemble: 'Satukan lapisan',
  explodedHint: 'Sorot satu lapisan untuk menyorotnya',
  explodedAria: 'Diagram ledakan arsitektur produk',
  explodedBadgeExploded: '3d · ledakan',
  explodedBadgeAssembled: '3d · tersusun',

  // AI
  aiEyebrow: 'AI & Inovasi',
  aiTitle: 'Eksplorasi masa depan dengan AI',
  aiDesc:
    'Ketertarikan dan pengalaman integrasi AI/LLM berdasarkan project nyata di portfolio.',
  aiCardApps: 'Pengembangan aplikasi AI',
  aiCardChatbot: 'Integrasi AI chatbot',
  aiCardLlm: 'Integrasi LLM / API',
  aiCardAutomation: 'Otomasi cerdas',
  aiAssistantTitle: 'Asisten portofolio AI',
  aiDemoBadge: 'Demo',
  aiDemoNote:
    'Ini demo berbasis data portfolio lokal.',
  aiAnswerLabel: 'Jawaban',

  // About
  aboutEyebrow: 'Tentang',
  aboutTitle: 'Tentang Saya',

  // Skills
  skillsEyebrow: 'Keahlian',
  skillsTitle: 'Teknologi & Keahlian',
  skillsDesc:
    'Stack yang saya gunakan sehari-hari untuk membangun aplikasi web, integrasi, dan produk berbasis AI.',
  skillsGroupAria: 'Keahlian {group}',

  // Projects
  projectsEyebrow: 'Proyek',
  projectsTitle: 'Proyek Pilihan',
  projectsDesc:
    'Beberapa pekerjaan yang mewakili cara saya menyelesaikan masalah bisnis dengan software.',
  filterAria: 'Filter kategori proyek',
  filterAll: 'Semua',
  featuresTitle: 'Fitur utama',
  caseProblem: 'Masalah',
  caseRole: 'Peran saya',
  caseStack: 'Stack',
  caseImpact: 'Hasil / dampak',
  prevProject: 'Proyek sebelumnya',
  nextProject: 'Proyek berikutnya',
  internalNote: 'Proyek internal — tautan tidak dipublikasikan',
  projectsEmpty: 'Belum ada proyek pada kategori ini.',
  githubSuffix: 'di GitHub (tab baru)',
  techAria: 'Teknologi {name}',
  categories: {
    'Web Application': 'Aplikasi Web',
    Integration: 'Integrasi',
    'AI & Automation': 'AI & Otomasi',
    Dashboard: 'Dasbor',
  } as CategoryLabels,

  // Experience
  expEyebrow: 'Pengalaman',
  expTitle: 'Perjalanan Karier',
  expDesc: 'Dari sistem web rumah sakit hingga platform omnichannel dan integrasi AI.',

  // Services
  servicesEyebrow: 'Layanan',
  servicesTitle: 'Yang Bisa Saya Bantu',
  servicesDesc:
    'Yang bisa saya kerjakan dalam peran full-time atau sebagai freelancer jarak jauh.',

  // GitHub
  githubEyebrow: 'GitHub',
  githubTitle: 'Aktivitas di GitHub',
  githubDesc:
    'Kontribusi dan repository publik saya bisa dilihat langsung di GitHub.',
  githubLoading: 'Memuat data GitHub…',
  githubError:
    'Data GitHub tidak bisa dimuat sekarang (kemungkinan rate limit). Repository tetap bisa dilihat langsung di profil saya.',
  githubOpen: 'Buka GitHub',
  githubRepoLabel: 'repo',
  githubFollowersLabel: 'pengikut',
  githubEmpty:
    'Belum ada repository publik yang menonjol — tetap intip profil saya untuk aktivitas terbaru.',

  // Contact
  contactEyebrow: 'Kontak',
  contactTitle: 'Mari Bekerja Sama',
  contactHeadline: 'Mari bangun sesuatu yang andal bersama.',
  contactDesc:
    'Terbuka untuk peran full-time dan proyek freelance. Recruiter dan klien — silakan hubungi saya.',
  contactSideNote:
    'Butuh developer full-time, bantuan integrasi, atau diskusi produk? Kirim pesan — saya biasanya membalas dalam 1×24 jam.',
  whatsapp: 'WhatsApp',
  whatsappTodo: 'TODO: +62 857-8225-0228',
  whatsappMessage: 'Halo Andika, saya melihat portofolio Anda dan ingin berdiskusi.',
  sendEmail: 'Kirim Email',
  sendMessage: 'Kirim Pesan',
  copyEmail: 'Salin email',
  copied: 'Tersalin!',
  copyFailed: 'Gagal menyalin — salin manual',
  formMailtoNote:
    'Tautan email membuka aplikasi email Anda (mailto). Tidak ada data yang disimpan di server.',

  // Footer / misc
  builtNote: 'Dibuat dengan React & Tailwind CSS.',
  backToTopLink: 'Kembali ke atas ↑',
  backToTopAria: 'Kembali ke atas',
}

export type UiStrings = typeof id

const en: UiStrings = {
  // Navigation / chrome
  navAria: 'Main navigation',
  skipLink: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  logoAria: 'AH Andika. — back to top',
  navItems: [
    { id: 'arsitektur', label: 'Architecture' },
    { id: 'tentang', label: 'About' },
    { id: 'layanan', label: 'Services' },
    { id: 'proyek', label: 'Projects' },
    { id: 'keahlian', label: 'Skills' },
    { id: 'ai', label: 'AI' },
    { id: 'pengalaman', label: 'Experience' },
    { id: 'kontak', label: 'Contact' },
  ],
  ctaContact: 'Contact Me',
  langAria: 'Switch language',
  langId: 'ID',
  langEn: 'EN',

  // Theme toggle
  themeSystem: 'System',
  themeLight: 'Light',
  themeAriaSystem: 'Theme: System. Click to change.',
  themeAriaLight: 'Theme: Light. Click to change.',
  themeDark: 'Dark',
  themeAriaDark: 'Theme: Dark. Click to change.',

  // Hero
  greeting: "Hi, I'm",
  greetingElectric: "Hello, I'm",
  heroRoleElectric: 'Full Stack Developer & AI Enthusiast',
  heroHeadlineElectric: 'Turning Ideas Into Digital Experiences.',
  viewWork: 'View My Work',
  viewWorkElectric: 'Explore My Work',
  downloadCv: 'Download CV',
  downloadCvAria: 'Download CV — Andika Tri Handoyo (PDF)',
  demoLabel: 'Live Demo',
  demoSuffix: '(opens in a new tab)',
  socialsAria: 'Social links',
  heroVisualStatus: 'Building smarter solutions',

  // Before / after hero
  compareAria: 'Drag to compare before and after',
  compareBefore: 'Before',
  compareAfter: 'After',
  compareHint: 'Drag · pull to compare',
  compareBeforeTitle: 'Manual & scattered',
  compareAfterTitle: 'One flow, AI-assisted',
  compareBeforeNote: 'Messages from many channels scattered across separate dashboards.',
  compareAfterNote: 'Every channel unified in one inbox with AI replies.',
  compareChannel: 'All channels',
  compareInboxTitle: 'Unified inbox',
  compareAiLive: 'AI live',
  compareMsg1: 'Hi, is this still in stock?',
  compareMsg2: 'Can you ship to Jakarta?',
  compareAiReplyText: 'In stock — ready to ship today.',
  compareBeforeBadge: '6 dashboards',
  compareAfterBadge: '1 inbox',
  compareMissed: '3 missed',

  // Exploded view
  explodedEyebrow: 'Exploded View',
  explodedTitle: 'Under the Hood',
  explodedDesc:
    'Every product I build is made of connected layers. Pull them apart to see how the pieces fit together.',
  explodedToggle: 'Explode layers',
  explodedAssemble: 'Assemble layers',
  explodedHint: 'Hover a layer to highlight it',
  explodedAria: 'Exploded architecture diagram',
  explodedBadgeExploded: '3d · exploded',
  explodedBadgeAssembled: '3d · assembled',

  // AI
  aiEyebrow: 'AI & Innovation',
  aiTitle: 'Exploring the Future with AI',
  aiDesc:
    'AI/LLM interests and integration experience grounded in real portfolio projects.',
  aiCardApps: 'AI Application Development',
  aiCardChatbot: 'AI Chatbot Integration',
  aiCardLlm: 'LLM / API Integration',
  aiCardAutomation: 'Intelligent Automation',
  aiAssistantTitle: 'AI Portfolio Assistant',
  aiDemoBadge: 'Demo',
  aiDemoNote:
    'This is a local portfolio-data demo.',
  aiAnswerLabel: 'Answer',

  // About
  aboutEyebrow: 'About',
  aboutTitle: 'About Me',

  // Skills
  skillsEyebrow: 'Skills',
  skillsTitle: 'Technologies & Skills',
  skillsDesc:
    'The stack I use daily to build web applications, integrations, and AI-powered products.',
  skillsGroupAria: '{group} skills',

  // Projects
  projectsEyebrow: 'Projects',
  projectsTitle: 'Selected Projects',
  projectsDesc:
    'A selection of work that shows how I solve business problems with software.',
  filterAria: 'Filter project categories',
  filterAll: 'All',
  featuresTitle: 'Key features',
  caseProblem: 'Problem',
  caseRole: 'My role',
  caseStack: 'Stack',
  caseImpact: 'Outcome / impact',
  prevProject: 'Previous project',
  nextProject: 'Next project',
  internalNote: 'Internal project — links not published',
  projectsEmpty: 'No projects in this category yet.',
  githubSuffix: 'on GitHub (opens in a new tab)',
  techAria: '{name} technologies',
  categories: {
    'Web Application': 'Web Application',
    Integration: 'Integration',
    'AI & Automation': 'AI & Automation',
    Dashboard: 'Dashboard',
  } as CategoryLabels,

  // Experience
  expEyebrow: 'Experience',
  expTitle: 'Career Journey',
  expDesc:
    'From hospital web systems to omnichannel platforms and AI integrations.',

  // Services
  servicesEyebrow: 'Services',
  servicesTitle: 'What I Do',
  servicesDesc:
    'What I can deliver in a full-time role or as a remote freelancer.',

  // GitHub
  githubEyebrow: 'GitHub',
  githubTitle: 'GitHub Activity',
  githubDesc:
    'My contributions and public repositories are available directly on GitHub.',
  githubLoading: 'Loading GitHub data…',
  githubError:
    "GitHub data can't be loaded right now (possibly rate-limited). You can still view repositories directly on my profile.",
  githubOpen: 'Open GitHub',
  githubRepoLabel: 'repo',
  githubFollowersLabel: 'followers',
  githubEmpty:
    'No prominent public repositories yet — check my profile for recent activity.',

  // Contact
  contactEyebrow: 'Contact',
  contactTitle: "Let's Work Together",
  contactHeadline: "Let's build something reliable together.",
  contactDesc:
    'Open to full-time roles and freelance projects. Recruiters and clients — get in touch.',
  contactSideNote:
    'Hiring a full-time developer, need an integration, or want to discuss a product? Send a message — I usually reply within 24 hours.',
  whatsapp: 'WhatsApp',
  whatsappTodo: 'TODO: +62 857-8225-0228',
  whatsappMessage: 'Hi Andika, I saw your portfolio and would like to discuss an opportunity.',
  sendEmail: 'Send Email',
  sendMessage: 'Send Message',
  copyEmail: 'Copy email',
  copied: 'Copied!',
  copyFailed: 'Copy failed — copy manually',
  formMailtoNote:
    'The email link opens your email client (mailto). No data is stored on a server.',

  // Footer / misc
  builtNote: 'Built with React & Tailwind CSS.',
  backToTopLink: 'Back to top ↑',
  backToTopAria: 'Back to top',
}

export const ui: Record<Lang, UiStrings> = { id, en }

/** Fill `{placeholder}` tokens in a UI string. */
export function fmt(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => vars[key] ?? m)
}
