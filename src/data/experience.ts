import type { EducationItem, ExperienceItem } from '../types'

export const experiences: ExperienceItem[] = [
  {
    company: 'Kolink Network Solution',
    position: 'Full Stack Web Developer',
    period: { id: 'Nov 2025 – Nov 2026', en: 'Nov 2025 – Nov 2026' },
    location: 'Jakarta, Indonesia',
    highlights: [
      {
        id: 'Membangun dan merilis fitur full stack untuk produk web perusahaan (Laravel, Vue.js, MySQL).',
        en: 'Built and shipped full-stack features for the company web product (Laravel, Vue.js, MySQL).',
      },
      {
        id: 'Merancang endpoint REST API dan menghubungkan layanan pihak ketiga ke alur produk.',
        en: 'Designed REST API endpoints and connected third-party services into the product flow.',
      },
      {
        id: 'Menjaga kualitas rilis lewat code review, perbaikan bug, dan penyetelan performa. TODO: dampak terukur (waktu rilis / bug / performa) bila ada.',
        en: 'Protected release quality through code reviews, bug fixes, and performance tuning. TODO: add measurable impact (lead time / bugs / performance) if available.',
      },
    ],
    technologies: [
      'Laravel',
      'PHP',
      'Vue.js',
      'Tailwind CSS',
      'Alpine.js',
      'REST API',
      'AI / LLM',
      'WhatsApp API',
      'Telegram API',
      'Instagram API',
      'Facebook API',
      'TikTok API',
      'Marketplace API',
      'MySQL',
      'Git',
    ],
  },
  {
    company: 'Barantum.com',
    position: 'Full Stack Web Developer',
    period: { id: 'Ags 2022 – Okt 2025', en: 'Aug 2022 – Oct 2025' },
    location: 'Jakarta, Indonesia',
    highlights: [
      {
        id: 'Membangun platform omnichannel messaging yang menyatukan percakapan pelanggan ke satu inbox tim.',
        en: 'Built an omnichannel messaging platform that unifies customer conversations into one team inbox.',
      },
      {
        id: 'Mengintegrasikan AI chatbot serta API WhatsApp, Telegram, Instagram, Facebook, TikTok, dan marketplace.',
        en: 'Integrated AI chatbots plus WhatsApp, Telegram, Instagram, Facebook, TikTok, and marketplace APIs.',
      },
      {
        id: 'Mengotomasi alur operasional dan analisis data agar tim tidak mengerjakan proses berulang secara manual. TODO: dampak terukur (waktu respons / volume pesan / tiket) bila ada.',
        en: 'Automated operational workflows and data analysis so teams spend less time on repetitive manual work. TODO: add measurable impact (response time / message volume / tickets) if available.',
      },
    ],
    technologies: [
      'Laravel',
      'PHP',
      'Vue.js',
      'JavaScript',
      'REST API',
      'AI / LLM',
      'Webhook',
      'MySQL',
      'Git',
    ],
  },
  {
    company: 'Rumah Sakit Metropolitan Medical Centre (RS MMC)',
    position: 'Program Technician',
    period: { id: 'Feb 2021 – Agu 2022', en: 'Feb 2021 – Aug 2022' },
    location: 'Jakarta, Indonesia',
    highlights: [
      {
        id: 'Mengembangkan dan memelihara sistem web internal rumah sakit dengan PHP, JavaScript, jQuery, dan MySQL.',
        en: 'Developed and maintained the hospital internal web system with PHP, JavaScript, jQuery, and MySQL.',
      },
      {
        id: 'Menulis query SQL untuk laporan operasional agar data tidak dikumpulkan dari proses manual.',
        en: 'Wrote SQL queries for operational reports so data did not have to be assembled by hand.',
      },
      {
        id: 'Menyelesaikan perbaikan bug dan penyesuaian fitur berdasarkan kebutuhan pengguna. TODO: dampak terukur (waktu laporan / error) bila ada.',
        en: 'Delivered bug fixes and feature changes based on user needs. TODO: add measurable impact (report turnaround / errors) if available.',
      },
    ],
    technologies: ['PHP', 'JavaScript', 'jQuery', 'MySQL'],
  },
]

export const education: EducationItem[] = [
  {
    institution: 'LP3I Kramat',
    degree: { id: 'Teknik Informatika', en: 'Informatics Engineering' },
    period: '2018 – 2021',
  },
]
