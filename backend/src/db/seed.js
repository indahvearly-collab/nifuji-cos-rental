import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { pool, withTransaction } from '../config/db.js';
import { env } from '../config/env.js';
import { slugify } from '../utils/rentalMath.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsRoot = path.resolve(__dirname, '../../uploads');

function buildCostumeSvg({ title, series, badge, accent, bg1, bg2 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="38%" r="45%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <rect width="800" height="1000" fill="url(#glow)"/>
  <circle cx="400" cy="360" r="210" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.35" stroke-dasharray="10 10"/>
  <circle cx="400" cy="360" r="165" fill="${accent}" fill-opacity="0.12"/>
  <path d="M315 510 C315 430, 485 430, 485 510 L520 710 L280 710 Z" fill="#ffffff" fill-opacity="0.12" stroke="${accent}" stroke-width="3"/>
  <circle cx="400" cy="310" r="72" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2.5"/>
  <path d="M345 280 Q400 215 455 280" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
  <rect x="64" y="64" width="190" height="44" rx="22" fill="${accent}"/>
  <text x="159" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle">${badge}</text>
  <text x="400" y="810" font-family="system-ui, -apple-system, sans-serif" font-size="40" font-weight="800" fill="#ffffff" text-anchor="middle">${title}</text>
  <text x="400" y="856" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="500" fill="#cbd5e1" text-anchor="middle">${series}</text>
  <text x="400" y="924" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" letter-spacing="3" fill="${accent}" text-anchor="middle">NIFUJI COS RENTAL • SAMPLE KATALOG</text>
</svg>`;
}

function buildProofSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" width="600" height="420">
  <rect width="600" height="420" fill="#f8fafc"/>
  <rect x="28" y="28" width="544" height="364" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="28" y="28" width="544" height="68" rx="16" fill="#0f172a"/>
  <text x="56" y="70" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#ffffff">BUKTI TRANSFER BANK (CONTOH DEV)</text>
  <text x="56" y="145" font-family="system-ui, sans-serif" font-size="16" fill="#64748b">Status Transaksi</text>
  <text x="56" y="174" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#16a34a">BERHASIL</text>
  <text x="56" y="225" font-family="system-ui, sans-serif" font-size="16" fill="#64748b">Tujuan Rekening</text>
  <text x="56" y="254" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#0f172a">BCA 1234-5678-90 a/n Nifuji Cos Rental</text>
  <text x="56" y="305" font-family="system-ui, sans-serif" font-size="16" fill="#64748b">Nominal Transfer</text>
  <text x="56" y="338" font-family="system-ui, sans-serif" font-size="26" font-weight="800" fill="#e11d48">Rp 320.000</text>
</svg>`;
}

async function ensureSampleAssets() {
  const costumeDir = path.join(uploadsRoot, 'costumes');
  const paymentDir = path.join(uploadsRoot, 'payments');
  await fs.mkdir(costumeDir, { recursive: true });
  await fs.mkdir(paymentDir, { recursive: true });

  const assets = [
    { file: 'frieren.svg', title: 'Frieren', series: 'Sousou no Frieren', badge: 'ANIME', accent: '#38bdf8', bg1: '#0f172a', bg2: '#1e293b' },
    { file: 'raiden.svg', title: 'Raiden Shogun', series: 'Genshin Impact', badge: 'GAME', accent: '#a855f7', bg1: '#1e1b4b', bg2: '#312e81' },
    { file: 'gojo.svg', title: 'Gojo Satoru', series: 'Jujutsu Kaisen', badge: 'ANIME', accent: '#60a5fa', bg1: '#090d16', bg2: '#172554' },
    { file: 'suisei.svg', title: 'Hoshimachi Suisei', series: 'Hololive JP', badge: 'VTUBER', accent: '#3b82f6', bg1: '#0f172a', bg2: '#1d4ed8' },
    { file: 'furina.svg', title: 'Furina de Fontaine', series: 'Genshin Impact', badge: 'GAME', accent: '#22d3ee', bg1: '#0c192c', bg2: '#164e63' },
    { file: 'nezuko.svg', title: 'Kamado Nezuko', series: 'Kimetsu no Yaiba', badge: 'ANIME', accent: '#f43f5e', bg1: '#1f1018', bg2: '#4c0519' }
  ];

  for (const item of assets) {
    await fs.writeFile(path.join(costumeDir, item.file), buildCostumeSvg(item), 'utf8');
  }
  await fs.writeFile(path.join(paymentDir, 'sample-proof.svg'), buildProofSvg(), 'utf8');
}

async function seed() {
  await ensureSampleAssets();

  await withTransaction(async (conn) => {
    const adminHash = await bcrypt.hash(env.seedAdmin.password, 10);
    const customerHash = await bcrypt.hash('Customer!2026', 10);

    await conn.execute(
      `INSERT INTO users (name, email, password_hash, phone, address, role)
       VALUES (?, ?, ?, ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      ['Admin Nifuji', env.seedAdmin.email, adminHash, '081234567890', 'Studio Nifuji Cos Rental, Bandung']
    );

    await conn.execute(
      `INSERT INTO users (name, email, password_hash, phone, address, role)
       VALUES (?, ?, ?, ?, ?, 'customer')
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      ['Sakura Minamoto', 'sakura@example.com', customerHash, '082198765432', 'Jl. Dago No. 45, Bandung']
    );

    const [[customer]] = await conn.execute('SELECT id FROM users WHERE email = ?', ['sakura@example.com']);
    const [[admin]] = await conn.execute('SELECT id FROM users WHERE email = ?', [env.seedAdmin.email]);

    const categorySeed = [
      { name: 'Anime', description: 'Kostum karakter dari serial anime populer dan klasik.' },
      { name: 'Game', description: 'Kostum karakter game RPG, action, gacha, dan visual novel.' },
      { name: 'VTuber', description: 'Kostum karakter Virtual YouTuber dan idol digital.' },
      { name: 'Kimono & Yukata', description: 'Setelan tradisional Jepang dan kostum festival.' }
    ];

    for (const cat of categorySeed) {
      await conn.execute(
        `INSERT INTO categories (name, slug, description)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE description = VALUES(description)`,
        [cat.name, slugify(cat.name), cat.description]
      );
    }

    const [catRows] = await conn.execute('SELECT id, name FROM categories');
    const catMap = Object.fromEntries(catRows.map((c) => [c.name, c.id]));

    const costumeSeed = [
      {
        category: 'Anime',
        character_name: 'Frieren',
        series_title: 'Sousou no Frieren',
        description: 'Kostum mage Frieren lengkap dengan detail bordir emas, jubah putih, dan wig styling rapi siap pakai event.',
        size_info: 'M (LD 86-92cm, LP 68-74cm)',
        package_contents: 'Dress putih, cape bahu dengan bordir emas, belt, stoking hitam, anting merah, wig styled',
        rental_notes: 'Staff kayu tersedia sebagai add-on opsional saat konfirmasi. Harap tidak mencuci wig sendiri.',
        daily_price: 135000,
        stock: 2,
        is_featured: 1,
        image: '/uploads/costumes/frieren.svg'
      },
      {
        category: 'Game',
        character_name: 'Raiden Shogun',
        series_title: 'Genshin Impact',
        description: 'Kostum kimono Inazuma Raiden Shogun kualitas HQ dengan obi belakang besar, ornamen aksesoris resin, dan wig kepang.',
        size_info: 'L (LD 90-96cm, LP 74-80cm)',
        package_contents: 'Kimono set, obi & pita belakang, aksesoris bahu & vision, hairpiece bunga, stoking, wig kepang',
        rental_notes: 'Aksesoris resin rapuh, mohon simpan kembali ke dalam hardcase setelah pemakaian.',
        daily_price: 185000,
        stock: 2,
        is_featured: 1,
        image: '/uploads/costumes/raiden.svg'
      },
      {
        category: 'Anime',
        character_name: 'Gojo Satoru',
        series_title: 'Jujutsu Kaisen',
        description: 'Seragam Jujutsu High Gojo Satoru bahan drill tebal nyaman dipakai seharian, dilengkapi blindfold dan kacamata hitam.',
        size_info: 'L (LD 96-102cm, Bahu 45cm)',
        package_contents: 'Jaket kerah tinggi, celana panjang, penutup mata (blindfold), kacamata bulat hitam, wig putih',
        rental_notes: 'Cocok untuk pemula maupun event indoor/outdoor.',
        daily_price: 110000,
        stock: 3,
        is_featured: 1,
        image: '/uploads/costumes/gojo.svg'
      },
      {
        category: 'VTuber',
        character_name: 'Hoshimachi Suisei (Default Idol)',
        series_title: 'Hololive JP',
        description: 'Kostum stage idol Hoshimachi Suisei motif kotak biru-putih dengan aksen bintang dan dasi biru.',
        size_info: 'S (LD 80-85cm, LP 64-68cm)',
        package_contents: 'Blouse, rok tartan biru, outer capelet, topi baret bintang, sarung tangan, wig biru styled',
        rental_notes: 'Harap berhati-hati dengan pin bintang pada topi dan dasi.',
        daily_price: 150000,
        stock: 1,
        is_featured: 1,
        image: '/uploads/costumes/suisei.svg'
      },
      {
        category: 'Game',
        character_name: 'Furina de Fontaine (Ousia)',
        series_title: 'Genshin Impact',
        description: 'Kostum aristokrat Fontaine dengan detail jacquard biru tua, top hat ikonik, dan ekor jas beraksen vision.',
        size_info: 'M (LD 85-90cm, LP 68-73cm)',
        package_contents: 'Kemeja jabot, vest, coat biru tua, celana pendek, top hat, sarung tangan, vision, wig styled',
        rental_notes: 'Top hat dikirim dalam box terpisah agar tidak penyok.',
        daily_price: 175000,
        stock: 2,
        is_featured: 0,
        image: '/uploads/costumes/furina.svg'
      },
      {
        category: 'Anime',
        character_name: 'Kamado Nezuko',
        series_title: 'Kimetsu no Yaiba',
        description: 'Kimono pink motif asanoha lengkap dengan haori hitam, obi merah-putih, dan properti bambu higienis.',
        size_info: 'M (LD 84-90cm, LP 66-72cm)',
        package_contents: 'Kimono pink, haori hitam, obi & tali hijau, pelindung betis, pita rambut pink, bambu steril, wig',
        rental_notes: 'Properti bambu selalu disterilkan sebelum dan sesudah sewa.',
        daily_price: 105000,
        stock: 3,
        is_featured: 0,
        image: '/uploads/costumes/nezuko.svg'
      }
    ];

    for (const item of costumeSeed) {
      const slug = slugify(`${item.character_name}-${item.series_title}`);
      await conn.execute(
        `INSERT INTO costumes
         (category_id, character_name, series_title, slug, description, size_info, package_contents, rental_notes, daily_price, stock, status, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)
         ON DUPLICATE KEY UPDATE daily_price = VALUES(daily_price), stock = VALUES(stock), is_featured = VALUES(is_featured)`,
        [
          catMap[item.category],
          item.character_name,
          item.series_title,
          slug,
          item.description,
          item.size_info,
          item.package_contents,
          item.rental_notes,
          item.daily_price,
          item.stock,
          item.is_featured
        ]
      );

      const [[costumeRow]] = await conn.execute('SELECT id FROM costumes WHERE slug = ?', [slug]);
      const [[existingImg]] = await conn.execute(
        'SELECT id FROM costume_images WHERE costume_id = ? LIMIT 1',
        [costumeRow.id]
      );
      if (!existingImg) {
        await conn.execute(
          'INSERT INTO costume_images (costume_id, image_url, is_primary, sort_order) VALUES (?, ?, 1, 0)',
          [costumeRow.id, item.image]
        );
      }
    }

    // Seed sample completed booking + payment + genuine linked review (only if not yet present)
    const [[existingBooking]] = await conn.execute(
      'SELECT id FROM bookings WHERE booking_code = ?',
      ['NFJ-SAMPLE-0001']
    );

    if (!existingBooking) {
      const [[frieren]] = await conn.execute(
        'SELECT id, daily_price FROM costumes WHERE character_name = ? LIMIT 1',
        ['Frieren']
      );
      const [[raiden]] = await conn.execute(
        'SELECT id, daily_price FROM costumes WHERE character_name = ? LIMIT 1',
        ['Raiden Shogun']
      );

      // 1) Completed booking with verified payment and linked review
      const [res1] = await conn.execute(
        `INSERT INTO bookings (user_id, booking_code, start_date, end_date, total_days, total_amount, notes, status)
         VALUES (?, 'NFJ-SAMPLE-0001', DATE_SUB(CURDATE(), INTERVAL 14 DAY), DATE_SUB(CURDATE(), INTERVAL 12 DAY), 3, ?, 'Event Comifuro', 'Selesai')`,
        [customer.id, Number(frieren.daily_price) * 3]
      );
      const b1Id = res1.insertId;
      await conn.execute(
        `INSERT INTO booking_details (booking_id, costume_id, quantity, price_per_day, subtotal)
         VALUES (?, ?, 1, ?, ?)`,
        [b1Id, frieren.id, frieren.daily_price, Number(frieren.daily_price) * 3]
      );
      await conn.execute(
        `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
         VALUES (?, NULL, 'Selesai', ?, 'Data contoh pesanan selesai untuk pengembangan')`,
        [b1Id, admin.id]
      );
      await conn.execute(
        `INSERT INTO payments (booking_id, method, amount, proof_url, status, verified_by, verified_at)
         VALUES (?, 'Transfer Bank', ?, '/uploads/payments/sample-proof.svg', 'Lunas', ?, NOW())`,
        [b1Id, Number(frieren.daily_price) * 3, admin.id]
      );
      await conn.execute(
        `INSERT INTO reviews (user_id, booking_id, costume_id, rating, comment, moderation_status)
         VALUES (?, ?, ?, 5, 'Kostum sangat bersih, wangi, dan wig Frieren sudah di-styling rapi. Pengemasan juga aman!', 'approved')`,
        [customer.id, b1Id, frieren.id]
      );

      // 2) Pending verification booking so admin can test payment verification right away
      const [res2] = await conn.execute(
        `INSERT INTO bookings (user_id, booking_code, start_date, end_date, total_days, total_amount, notes, status)
         VALUES (?, 'NFJ-SAMPLE-0002', DATE_ADD(CURDATE(), INTERVAL 5 DAY), DATE_ADD(CURDATE(), INTERVAL 6 DAY), 2, ?, 'Photoshoot studio weekend', 'Menunggu Verifikasi')`,
        [customer.id, Number(raiden.daily_price) * 2]
      );
      const b2Id = res2.insertId;
      await conn.execute(
        `INSERT INTO booking_details (booking_id, costume_id, quantity, price_per_day, subtotal)
         VALUES (?, ?, 1, ?, ?)`,
        [b2Id, raiden.id, raiden.daily_price, Number(raiden.daily_price) * 2]
      );
      await conn.execute(
        `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
         VALUES (?, 'Menunggu Pembayaran', 'Menunggu Verifikasi', ?, 'Bukti transfer diunggah pelanggan')`,
        [b2Id, customer.id]
      );
      await conn.execute(
        `INSERT INTO payments (booking_id, method, amount, proof_url, status)
         VALUES (?, 'Transfer Bank', ?, '/uploads/payments/sample-proof.svg', 'Menunggu Verifikasi')`,
        [b2Id, Number(raiden.daily_price) * 2]
      );
    }
  });

  console.log('[db:seed] Data awal Nifuji Cos Rental berhasil diisi.');
  await pool.end();
}

seed().catch((error) => {
  console.error('[db:seed] Gagal mengisi seed database:', error.message);
  process.exit(1);
});
