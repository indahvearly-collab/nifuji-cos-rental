import alyaMikhailovnaImg from '../assets/images/Alya Mikhailovna.jpg';
import angelDevilsImg from '../assets/images/Angel Devils.jpg';
import gawrGuraLolitaImg from '../assets/images/Gawr Gura LOgita.jpg';
import izumiYuuImg from '../assets/images/Izumi yuu.jpg';
import jabamiYumekoImg from '../assets/images/Jabami Yumeko.jpg';
import jubahSnkImg from '../assets/images/Jubah Shingeki No Kyujin.jpg';
import kaguyaSamaImg from '../assets/images/Kaguya - Sama Ver 1.jpg';
import kaiserVer2Img from '../assets/images/kaiser ver 2.jpg';
import kanaoTsuyuriImg from '../assets/images/Kanao Tyusuri.jpg';
import kaoriImg from '../assets/images/Kaori.jpg';
import kiraraImg from '../assets/images/Kirara.jpg';
import maidDressImg from '../assets/images/Maid Dress.jpg';
import neneYashiroImg from '../assets/images/Nene Yashiro.jpg';
import shikimoriImg from '../assets/images/Shikomori.jpg';
import topengImg from '../assets/images/Topeng.jpg';
import waguriKaorukoImg from '../assets/images/Waguri Kauruko.jpg';
import wigNahidaImg from '../assets/images/Wig Nahida.jpg';
import zetaNusantara2Img from '../assets/images/Zeta Nusantara 2.jpg';

/**
 * ============================================================================
 * DATA KATALOG PRODUK RESMI — NIFUJI COSTUME RENTAL
 * ============================================================================
 * CATATAN PENGELOLAAN FOTO & DATA ADMIN:
 * 1. Semua 18 produk resmi tersimpan terpusat di array `PRODUCTS` di bawah ini.
 * 2. Seluruh foto asli di-import langsung dari folder `src/assets/images/`.
 * 3. Jika ada foto yang belum tersedia atau gagal dimuat, komponen
 *    `ImageWithFallback` otomatis menampilkan placeholder "Photo Coming Soon".
 * 4. Untuk memperbarui harga, ukuran, kategori, atau status stok, cukup ubah
 *    data pada produk terkait di file ini.
 * ============================================================================
 */

export const PRODUCT_CATEGORIES = [
  {
    id: 'Anime Costume',
    title: 'Anime Costume',
    description: 'Kostum karakter anime, karakter game, dan karakter populer lainnya dengan detail rapi.',
    subCategories: [
      'Kostum karakter anime',
      'Kostum karakter game',
      'Kostum karakter lainnya',
    ],
    image: alyaMikhailovnaImg,
    badge: 'Terpopuler',
  },
  {
    id: 'Wig Collection',
    title: 'Wig Collection',
    description: 'Wig karakter anime berbagai warna, model pendek hingga panjang yang lembut dan siap pakai.',
    subCategories: [
      'Wig berbagai warna',
      'Wig karakter anime',
      'Wig pendek dan panjang',
    ],
    image: wigNahidaImg,
    badge: 'Soft Fiber',
  },
  {
    id: 'Cosplay Accessories',
    title: 'Cosplay Accessories',
    description: 'Aksesori karakter, properti cosplay, jubah, topeng, dan pelengkap kostum lainnya.',
    subCategories: [
      'Aksesori karakter',
      'Properti cosplay',
      'Pelengkap kostum',
    ],
    image: jubahSnkImg,
    badge: 'Detail Lengkap',
  },
  {
    id: 'Complete Cosplay Set',
    title: 'Complete Cosplay Set',
    description: 'Paket praktis kostum lengkap untuk langsung tampil maksimal di event maupun photoshoot.',
    subCategories: [
      'Paket kostum dan wig',
      'Paket kostum dan aksesori',
      'Paket cosplay lengkap',
    ],
    image: zetaNusantara2Img,
    badge: 'Hemat & Praktis',
  },
];

export const HERO_SHOWCASE_IMAGES = {
  main: zetaNusantara2Img,
  secondary: alyaMikhailovnaImg,
  wig: wigNahidaImg,
  accessories: topengImg,
  completeSet: kiraraImg,
};

export const PRODUCTS = [
  {
    id: 'nifuji-001',
    name: 'Izumi Yuu',
    character: 'Izumi Yuu',
    anime: "Shikimori's Not Just a Cutie",
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 85000,
    duration: '3 Hari',
    priceFormatted: 'Rp85.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: izumiYuuImg,
    description:
      'Kostum cosplay karakter Izumi Yuu untuk kebutuhan event maupun photoshoot. Informasi detail ukuran dan ketersediaan tanggal sewa dikonfirmasi ke admin via Instagram DM.',
    includes: ['Set kostum Izumi Yuu', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-002',
    name: 'Kanao Tsuyuri',
    character: 'Kanao Tsuyuri',
    anime: 'Kimetsu no Yaiba',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 80000,
    duration: '3 Hari',
    priceFormatted: 'Rp80.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: kanaoTsuyuriImg,
    description:
      'Kostum cosplay karakter Kanao Tsuyuri dari Kimetsu no Yaiba. Cocok untuk event anime, gathering komunitas, dan sesi foto.',
    includes: ['Set kostum Kanao Tsuyuri', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-003',
    name: 'Jabami Yumeko',
    character: 'Jabami Yumeko',
    anime: 'Kakegurui',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 70000,
    duration: '3 Hari',
    priceFormatted: 'Rp70.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: jabamiYumekoImg,
    description:
      'Kostum seragam ikonik karakter Jabami Yumeko dari serial anime Kakegurui. Rapi dan nyaman dipakai selama acara.',
    includes: ['Set kostum Jabami Yumeko', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-004',
    name: 'Kaguya-Sama Ver 1',
    character: 'Shinomiya Kaguya',
    anime: 'Kaguya-sama: Love Is War',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 35000,
    duration: '3 Hari',
    priceFormatted: 'Rp35.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: kaguyaSamaImg,
    description:
      'Kostum cosplay Kaguya-Sama Ver 1 dengan harga sewa terjangkau untuk durasi 3 hari. Hubungi admin untuk cek ukuran dan ketersediaan.',
    includes: ['Kostum Kaguya-Sama Ver 1', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-005',
    name: 'Zeta Nusantara 2',
    character: 'Vestia Zeta',
    anime: 'Hololive ID',
    category: 'Complete Cosplay Set',
    subCategory: 'Paket cosplay lengkap',
    price: 140000,
    duration: '3 Hari',
    priceFormatted: 'Rp140.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: zetaNusantara2Img,
    description:
      'Kostum cosplay Zeta Nusantara 2 dengan tampilan spesial dan detail elegan untuk tampil maksimal di event cosplay Pulau Bangka.',
    includes: ['Set kostum Zeta Nusantara 2', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-006',
    name: 'Topeng',
    character: 'Mask / Topeng Cosplay',
    anime: 'Cosplay Props & Accessories',
    category: 'Cosplay Accessories',
    subCategory: 'Properti cosplay',
    price: 25000,
    duration: '3 Hari',
    priceFormatted: 'Rp25.000 / 3 Hari',
    size: 'All Size',
    availability: 'Available',
    featured: false,
    image: topengImg,
    description:
      'Aksesori topeng cosplay sebagai pelengkap karakter maupun properti photoshoot agar penampilan semakin berkarakter.',
    includes: ['1x Topeng cosplay', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-007',
    name: 'Maid Dress',
    character: 'Classic Maid',
    anime: 'Anime & Original Cosplay',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter lainnya',
    price: 65000,
    duration: '3 Hari',
    priceFormatted: 'Rp65.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: maidDressImg,
    description:
      'Maid Dress bernuansa kawaii yang nyaman dipakai untuk berbagai tema event, maid cafe, atau konten foto.',
    includes: ['Maid Dress', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-008',
    name: 'Kaori',
    character: 'Miyazono Kaori',
    anime: 'Shigatsu wa Kimi no Uso',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 75000,
    duration: '3 Hari',
    priceFormatted: 'Rp75.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: kaoriImg,
    description:
      'Kostum cosplay karakter Kaori yang anggun dan rapi. Cocok untuk sesi foto outdoor maupun indoor di area Pulau Bangka.',
    includes: ['Set kostum Kaori', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-009',
    name: 'Kirara',
    character: 'Kirara',
    anime: 'Genshin Impact',
    category: 'Complete Cosplay Set',
    subCategory: 'Paket kostum dan aksesori',
    price: 110000,
    duration: '3 Hari',
    priceFormatted: 'Rp110.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: kiraraImg,
    description:
      'Kostum cosplay karakter Kirara dari game Genshin Impact dengan detail kostum yang khas dan menarik perhatian.',
    includes: ['Set kostum Kirara', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-010',
    name: 'Wig Nahida',
    character: 'Nahida',
    anime: 'Genshin Impact',
    category: 'Wig Collection',
    subCategory: 'Wig karakter anime',
    price: 35000,
    duration: '3 Hari',
    priceFormatted: 'Rp35.000 / 3 Hari',
    size: 'All Size (Adjustable)',
    availability: 'Available',
    featured: false,
    image: wigNahidaImg,
    description:
      'Wig karakter Nahida dari Genshin Impact dengan serat halus dan warna khas yang siap menunjang penampilan cosplay kamu.',
    includes: ['1x Wig Nahida', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-011',
    name: 'Jubah Shingeki No Kyujin',
    character: 'Survey Corps',
    anime: 'Shingeki no Kyojin',
    category: 'Cosplay Accessories',
    subCategory: 'Pelengkap kostum',
    price: 30000,
    duration: '3 Hari',
    priceFormatted: 'Rp30.000 / 3 Hari',
    size: 'All Size',
    availability: 'Available',
    featured: false,
    image: jubahSnkImg,
    description:
      'Jubah ikonik Survey Corps dari seri Shingeki no Kyojin sebagai pelengkap kostum yang praktis dipakai.',
    includes: ['1x Jubah Shingeki No Kyujin', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-012',
    name: 'Angel Devils',
    character: 'Angel Devil',
    anime: 'Chainsaw Man',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 60000,
    duration: '3 Hari',
    priceFormatted: 'Rp60.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: angelDevilsImg,
    description:
      'Kostum cosplay karakter Angel Devils dari seri Chainsaw Man. Tanyakan detail kelengkapan dan ukuran ke admin via Instagram DM.',
    includes: ['Set kostum Angel Devils', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-013',
    name: 'Shikimori',
    character: 'Shikimori Micchon',
    anime: "Shikimori's Not Just a Cutie",
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 75000,
    duration: '3 Hari',
    priceFormatted: 'Rp75.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: shikimoriImg,
    description:
      'Kostum cosplay karakter Shikimori dari anime Shikimori-san. Sangat cocok dipasangkan dengan kostum Izumi Yuu untuk couple cosplay.',
    includes: ['Set kostum Shikimori', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-014',
    name: 'Alya Mikhailovna',
    character: 'Alisa Mikhailovna Kujou',
    anime: 'Roshidere',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 85000,
    duration: '3 Hari',
    priceFormatted: 'Rp85.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: alyaMikhailovnaImg,
    description:
      'Kostum seragam karakter Alya Mikhailovna yang rapi dan populer untuk event cosplay maupun photoshoot bertema anime sekolah.',
    includes: ['Set kostum Alya Mikhailovna', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-015',
    name: 'Waguri Kaoruko',
    character: 'Waguri Kaoruko',
    anime: 'Kaoru Hana wa Rin to Saku',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 80000,
    duration: '3 Hari',
    priceFormatted: 'Rp80.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: waguriKaorukoImg,
    description:
      'Kostum cosplay karakter Waguri Kaoruko yang manis dan rapi, siap menemani event maupun sesi foto komunitas di Bangka.',
    includes: ['Set kostum Waguri Kaoruko', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-016',
    name: 'Gawr Gura Lolita',
    character: 'Gawr Gura',
    anime: 'Hololive EN',
    category: 'Complete Cosplay Set',
    subCategory: 'Paket cosplay lengkap',
    price: 120000,
    duration: '3 Hari',
    priceFormatted: 'Rp120.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: true,
    image: gawrGuraLolitaImg,
    description:
      'Kostum Gawr Gura versi Lolita bertema biru-putih yang menggemaskan dan detail untuk tampil mencuri perhatian di event cosplay.',
    includes: ['Set kostum Gawr Gura Lolita', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-017',
    name: 'Nene Yashiro',
    character: 'Yashiro Nene',
    anime: 'Jibaku Shounen Hanako-kun',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 90000,
    duration: '3 Hari',
    priceFormatted: 'Rp90.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: neneYashiroImg,
    description:
      'Kostum cosplay karakter Nene Yashiro dari seri Jibaku Shounen Hanako-kun dengan potongan khas yang unik.',
    includes: ['Set kostum Nene Yashiro', 'Durasi sewa 3 Hari'],
  },
  {
    id: 'nifuji-018',
    name: 'Kaiser Ver 2',
    character: 'Michael Kaiser',
    anime: 'Blue Lock',
    category: 'Anime Costume',
    subCategory: 'Kostum karakter anime',
    price: 95000,
    duration: '3 Hari',
    priceFormatted: 'Rp95.000 / 3 Hari',
    size: 'Konfirmasi Admin',
    availability: 'Available',
    featured: false,
    image: kaiserVer2Img,
    description:
      'Kostum cosplay karakter Michael Kaiser (Ver 2) dari anime populer Blue Lock. Hubungi admin untuk info ukuran dan jadwal sewa.',
    includes: ['Set kostum Kaiser Ver 2', 'Durasi sewa 3 Hari'],
  },
];
