import type { L } from './content';
import corekindLogo from '../assets/corekind/corekind.svg';
import writeenLogo from '../assets/projects/writeen.svg';
import ibubantuLogo from '../assets/corekind/ibubantu.webp';
import yellowcartLogo from '../assets/corekind/yellowcart.webp';
import salesmaxxingLogo from '../assets/corekind/salesmaxxing.webp';
import contentmaxxingLogo from '../assets/corekind/contentmaxxing.webp';
import jadisetaraLogo from '../assets/corekind/jadisetara.webp';

export type VentureStatus = 'live' | 'ideation';
export type OfferKind = 'invest' | 'partner' | 'public';

export interface VentureProduct {
  name: string;
  logo: string;
  status: VentureStatus;
  desc: L;
  url?: string;
  /** Wide wordmark logos get a wider frame */
  wide?: boolean;
}

export interface VentureOffer {
  kind: OfferKind;
  title: L;
  desc: L;
  cta: L;
  href: string;
}

const WA = 'https://wa.me/6285882766408?text=';

export const corekind = {
  logo: corekindLogo,
  url: 'https://corekind.io',
  urlLabel: 'corekind.io',
  email: 'hello@corekind.io',
  sectionTitle: { en: 'My Venture', id: 'Venture Saya' } as L,
  sectionSubtitle: {
    en: 'The sociotech company I co-founded, and where you can join in',
    id: 'Perusahaan sociotech yang saya dirikan bersama, dan cara kamu bisa ikut terlibat',
  } as L,
  eyebrow: { en: 'Sociotech Company', id: 'Perusahaan Sociotech' } as L,
  tagline: { en: 'Elevate Technology. Scale Kindness.', id: 'Elevate Technology. Scale Kindness.' } as L,
  role: { en: 'Co-Founder', id: 'Co-Founder' } as L,
  intro: {
    en: 'We build healthy, high-impact technology: born from real social problems, grown into self-sustaining businesses, and designed so its benefits reach as many people as possible.',
    id: 'Kami membangun teknologi yang sehat dan berdampak: lahir dari masalah sosial yang nyata, tumbuh sebagai bisnis yang mandiri, dan dirancang agar manfaatnya dirasakan sebanyak mungkin orang.',
  } as L,
  stats: [
    { value: '6', label: { en: 'projects', id: 'proyek' } as L },
    { value: '2', label: { en: 'live', id: 'berjalan' } as L },
    { value: '4', label: { en: 'in ideation', id: 'tahap ideasi' } as L },
  ],
  visit: { en: 'Visit corekind.io', id: 'Kunjungi corekind.io' } as L,
  exploreHint: {
    en: 'Hover or tap a logo to meet each project ✦',
    id: 'Sorot atau ketuk logonya untuk kenalan sama tiap proyek ✦',
  } as L,
  productsTitle: { en: 'Six projects, one mission', id: 'Enam proyek, satu misi' } as L,
  productsNote: {
    en: 'Two are already running, the rest are in ideation.',
    id: 'Dua sudah berjalan, sisanya dalam tahap ideasi.',
  } as L,
  statusLabel: {
    live: { en: 'Live', id: 'Berjalan' },
    ideation: { en: 'Ideation', id: 'Ideasi' },
  } as Record<VentureStatus, L>,
  products: [
    {
      name: 'Writeen',
      logo: writeenLogo,
      status: 'live',
      url: 'https://writeen.id',
      desc: {
        en: 'Thesis mentoring, so no student has to write their thesis alone.',
        id: 'Pendampingan skripsi, karena skripsi tidak harus dikerjakan sendirian.',
      },
    },
    {
      name: 'IbuBantu',
      logo: ibubantuLogo,
      status: 'live',
      url: 'https://ibubantu.corekind.io/',
      desc: {
        en: 'Home help from moms nearby: childcare, tutoring, elderly care, and chores.',
        id: 'Bantuan rumah dari ibu-ibu di sekitar: jaga anak, les, rawat lansia, dan beres rumah.',
      },
    },
    {
      name: 'Jadi Setara',
      logo: jadisetaraLogo,
      status: 'ideation',
      desc: {
        en: 'Equal access to work, business, and health for vulnerable groups.',
        id: 'Akses yang setara untuk kerja, usaha, dan kesehatan bagi kelompok rentan.',
      },
    },
    {
      name: 'YellowCart.AI',
      logo: yellowcartLogo,
      status: 'ideation',
      desc: {
        en: 'TikTok Shop growth infrastructure, run by six AI employees.',
        id: 'Infrastruktur pertumbuhan TikTok Shop, dijalankan enam karyawan AI.',
      },
    },
    {
      name: 'SalesMaxxing.AI',
      logo: salesmaxxingLogo,
      status: 'ideation',
      wide: true,
      desc: {
        en: 'B2B sales automation: you only pay when the deal closes.',
        id: 'Otomasi sales B2B: bayar hanya saat deal-nya closing.',
      },
    },
    {
      name: 'ContentMaxxing.AI',
      logo: contentmaxxingLogo,
      status: 'ideation',
      desc: {
        en: 'An AI content studio for TikTok Shop creators and sellers.',
        id: 'Studio konten AI untuk kreator dan seller TikTok Shop.',
      },
    },
  ] as VentureProduct[],
  offersTitle: { en: 'Want to get involved?', id: 'Mau ikut terlibat?' } as L,
  offersNote: { en: 'Pick the role that fits you.', id: 'Pilih peran yang paling cocok buat kamu.' } as L,
  offers: [
    {
      kind: 'invest',
      title: { en: 'Investors & Impact Funds', id: 'Investor & Impact Fund' },
      desc: {
        en: 'Fund social businesses that grow and can be measured.',
        id: 'Danai bisnis sosial yang tumbuh dan terukur.',
      },
      cta: { en: 'Schedule a call', id: 'Jadwalkan obrolan' },
      href: WA + encodeURIComponent('Halo tim CoreKind, saya tertarik berdiskusi soal investasi.'),
    },
    {
      kind: 'partner',
      title: { en: 'Strategic Partners', id: 'Mitra Strategis' },
      desc: {
        en: 'Have a network, a community, or a CSR program? Let’s widen our reach together.',
        id: 'Punya jaringan, komunitas, atau program CSR? Mari perluas jangkauan bersama.',
      },
      cta: { en: 'Explore a partnership', id: 'Jajaki kemitraan' },
      href: WA + encodeURIComponent('Halo tim CoreKind, saya ingin menjajaki kemitraan.'),
    },
    {
      kind: 'public',
      title: { en: 'Everyone', id: 'Masyarakat Umum' },
      desc: {
        en: 'Help decide which project launches first.',
        id: 'Bantu tentukan proyek mana yang diluncurkan duluan.',
      },
      cta: { en: 'Cast your vote', id: 'Beri suara' },
      href: 'https://corekind.io/#voting',
    },
  ] as VentureOffer[],
  emailNote: { en: 'Or email us at', id: 'Atau email kami di' } as L,
};
