import express from 'express';
import crypto from 'crypto';
import { pool, query, withTransaction } from '../config/db.js';
import { authenticate, optionalAuth, requireRole } from '../middleware/auth.js';
import { uploadCostumeImages } from '../middleware/upload.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { getCostumeAvailability } from '../utils/availability.js';
import { isValidDateString, slugify } from '../utils/rentalMath.js';

const router = express.Router();

async function attachImagesToCostumes(costumes) {
  if (!costumes.length) return [];
  const ids = costumes.map((c) => c.id);
  const placeholders = ids.map(() => '?').join(', ');
  const images = await query(
    `SELECT id, costume_id, image_url, is_primary, sort_order
     FROM costume_images
     WHERE costume_id IN (${placeholders})
     ORDER BY is_primary DESC, sort_order ASC, id ASC`,
    ids
  );

  const imageMap = new Map();
  for (const img of images) {
    if (!imageMap.has(img.costume_id)) imageMap.set(img.costume_id, []);
    imageMap.get(img.costume_id).push(img);
  }

  return costumes.map((c) => {
    const imgs = imageMap.get(c.id) || [];
    return {
      ...c,
      daily_price: Number(c.daily_price),
      stock: Number(c.stock),
      is_featured: Boolean(c.is_featured),
      primary_image: imgs[0]?.image_url || null,
      images: imgs
    };
  });
}

function buildCostumeFilterQuery(req, { includeAllStatuses = false } = {}) {
  const { search, categoryId, size, minPrice, maxPrice, featured, status } = req.query;
  const conditions = [];
  const params = [];

  if (!includeAllStatuses) {
    conditions.push("c.status = 'active'");
  } else if (status && ['active', 'inactive', 'archived'].includes(status)) {
    conditions.push('c.status = ?');
    params.push(status);
  }

  if (search?.trim()) {
    conditions.push('(c.character_name LIKE ? OR c.series_title LIKE ? OR c.description LIKE ?)');
    const kw = `%${search.trim()}%`;
    params.push(kw, kw, kw);
  }
  if (categoryId) {
    conditions.push('c.category_id = ?');
    params.push(Number(categoryId));
  }
  if (size?.trim()) {
    conditions.push('c.size_info LIKE ?');
    params.push(`%${size.trim()}%`);
  }
  if (minPrice !== undefined && minPrice !== '') {
    conditions.push('c.daily_price >= ?');
    params.push(Number(minPrice));
  }
  if (maxPrice !== undefined && maxPrice !== '') {
    conditions.push('c.daily_price <= ?');
    params.push(Number(maxPrice));
  }
  if (featured === 'true' || featured === '1') {
    conditions.push('c.is_featured = 1');
  }

  const whereSql = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  return { whereSql, params };
}

// Public catalog
router.get('/', asyncHandler(async (req, res) => {
  const { whereSql, params } = buildCostumeFilterQuery(req, { includeAllStatuses: false });
  const rows = await query(
    `SELECT c.*, cat.name AS category_name, cat.slug AS category_slug
     FROM costumes c
     INNER JOIN categories cat ON cat.id = c.category_id
     ${whereSql}
     ORDER BY c.is_featured DESC, c.created_at DESC`,
    params
  );

  let costumes = await attachImagesToCostumes(rows);

  const { startDate, endDate } = req.query;
  if (startDate && endDate && isValidDateString(startDate) && isValidDateString(endDate)) {
    costumes = await Promise.all(
      costumes.map(async (c) => {
        const avail = await getCostumeAvailability(pool, c.id, startDate, endDate, false);
        return { ...c, available_stock: avail ? avail.availableStock : 0 };
      })
    );
  }

  res.json({ success: true, costumes });
}));

// Admin full list (including inactive & archived)
router.get('/admin/list', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { whereSql, params } = buildCostumeFilterQuery(req, { includeAllStatuses: true });
  const rows = await query(
    `SELECT c.*, cat.name AS category_name, cat.slug AS category_slug
     FROM costumes c
     INNER JOIN categories cat ON cat.id = c.category_id
     ${whereSql}
     ORDER BY c.updated_at DESC, c.id DESC`,
    params
  );
  const costumes = await attachImagesToCostumes(rows);
  res.json({ success: true, costumes });
}));

// Public detail (or admin preview)
router.get('/:id', optionalAuth, asyncHandler(async (req, res) => {
  const { id } = req.params;
  const rows = await query(
    `SELECT c.*, cat.name AS category_name, cat.slug AS category_slug
     FROM costumes c
     INNER JOIN categories cat ON cat.id = c.category_id
     WHERE c.id = ? LIMIT 1`,
    [id]
  );
  const costume = rows[0];
  if (!costume) {
    throw new AppError('Kostum tidak ditemukan.', 404);
  }
  if (costume.status !== 'active' && req.user?.role !== 'admin') {
    throw new AppError('Kostum tidak tersedia di katalog.', 404);
  }

  const [enriched] = await attachImagesToCostumes([costume]);
  const reviews = await query(
    `SELECT r.id, r.rating, r.comment, r.created_at, u.name AS customer_name
     FROM reviews r
     INNER JOIN users u ON u.id = r.user_id
     WHERE r.costume_id = ? AND r.moderation_status = 'approved'
     ORDER BY r.created_at DESC`,
    [id]
  );

  res.json({
    success: true,
    costume: enriched,
    reviews
  });
}));

// Check availability for date range
router.get('/:id/availability', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { startDate, endDate } = req.query;
  if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
    throw new AppError('Parameter startDate dan endDate (YYYY-MM-DD) wajib valid.', 400);
  }
  if (endDate < startDate) {
    throw new AppError('Tanggal pengembalian harus sama atau setelah tanggal mulai sewa.', 400);
  }

  const avail = await getCostumeAvailability(pool, Number(id), startDate, endDate, false);
  if (!avail) {
    throw new AppError('Kostum tidak ditemukan.', 404);
  }

  res.json({
    success: true,
    costumeId: Number(id),
    startDate,
    endDate,
    totalStock: avail.totalStock,
    reservedQty: avail.reservedQty,
    availableStock: avail.availableStock,
    isActive: avail.costume.status === 'active'
  });
}));

function validateCostumeBody(body) {
  const {
    category_id,
    character_name,
    series_title,
    description,
    size_info,
    package_contents,
    daily_price,
    stock
  } = body || {};

  if (!category_id || !character_name?.trim() || !series_title?.trim() || !description?.trim() || !size_info?.trim() || !package_contents?.trim()) {
    throw new AppError('Kategori, nama karakter, judul anime/game, deskripsi, ukuran, dan isi paket wajib diisi.', 400);
  }
  const parsedPrice = Number(daily_price);
  const parsedStock = Number(stock);
  if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    throw new AppError('Harga sewa per hari harus lebih besar dari 0.', 400);
  }
  if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    throw new AppError('Stok unit harus berupa bilangan bulat 0 atau lebih.', 400);
  }
  return { parsedPrice, parsedStock };
}

// Admin create costume
router.post(
  '/',
  authenticate,
  requireRole('admin'),
  uploadCostumeImages.array('images', 5),
  asyncHandler(async (req, res) => {
    const { parsedPrice, parsedStock } = validateCostumeBody(req.body);
    const {
      category_id,
      character_name,
      series_title,
      description,
      size_info,
      package_contents,
      rental_notes,
      status = 'active',
      is_featured = '0'
    } = req.body;

    const [cat] = await query('SELECT id FROM categories WHERE id = ?', [Number(category_id)]);
    if (!cat) {
      throw new AppError('Kategori tidak ditemukan.', 404);
    }

    const baseSlug = slugify(`${character_name}-${series_title}`);
    const uniqueSlug = `${baseSlug}-${crypto.randomBytes(2).toString('hex')}`;
    const validStatus = ['active', 'inactive', 'archived'].includes(status) ? status : 'active';
    const featuredFlag = is_featured === '1' || is_featured === 'true' || is_featured === true ? 1 : 0;

    const createdId = await withTransaction(async (conn) => {
      const [result] = await conn.execute(
        `INSERT INTO costumes
         (category_id, character_name, series_title, slug, description, size_info, package_contents, rental_notes, daily_price, stock, status, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          Number(category_id),
          character_name.trim(),
          series_title.trim(),
          uniqueSlug,
          description.trim(),
          size_info.trim(),
          package_contents.trim(),
          rental_notes?.trim() || null,
          parsedPrice,
          parsedStock,
          validStatus,
          featuredFlag
        ]
      );

      const costumeId = result.insertId;
      const files = req.files || [];
      for (let i = 0; i < files.length; i += 1) {
        const url = `/uploads/costumes/${files[i].filename}`;
        await conn.execute(
          'INSERT INTO costume_images (costume_id, image_url, is_primary, sort_order) VALUES (?, ?, ?, ?)',
          [costumeId, url, i === 0 ? 1 : 0, i]
        );
      }
      return costumeId;
    });

    const [created] = await query(
      `SELECT c.*, cat.name AS category_name FROM costumes c INNER JOIN categories cat ON cat.id = c.category_id WHERE c.id = ?`,
      [createdId]
    );
    const [enriched] = await attachImagesToCostumes([created]);

    res.status(201).json({
      success: true,
      message: 'Kostum berhasil ditambahkan.',
      costume: enriched
    });
  })
);

// Admin update costume
router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  uploadCostumeImages.array('images', 5),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const [existing] = await query('SELECT id FROM costumes WHERE id = ?', [id]);
    if (!existing) {
      throw new AppError('Kostum tidak ditemukan.', 404);
    }

    const { parsedPrice, parsedStock } = validateCostumeBody(req.body);
    const {
      category_id,
      character_name,
      series_title,
      description,
      size_info,
      package_contents,
      rental_notes,
      status = 'active',
      is_featured = '0'
    } = req.body;

    const [cat] = await query('SELECT id FROM categories WHERE id = ?', [Number(category_id)]);
    if (!cat) {
      throw new AppError('Kategori tidak ditemukan.', 404);
    }

    const validStatus = ['active', 'inactive', 'archived'].includes(status) ? status : 'active';
    const featuredFlag = is_featured === '1' || is_featured === 'true' || is_featured === true ? 1 : 0;

    await withTransaction(async (conn) => {
      await conn.execute(
        `UPDATE costumes
         SET category_id = ?, character_name = ?, series_title = ?, description = ?,
             size_info = ?, package_contents = ?, rental_notes = ?, daily_price = ?,
             stock = ?, status = ?, is_featured = ?
         WHERE id = ?`,
        [
          Number(category_id),
          character_name.trim(),
          series_title.trim(),
          description.trim(),
          size_info.trim(),
          package_contents.trim(),
          rental_notes?.trim() || null,
          parsedPrice,
          parsedStock,
          validStatus,
          featuredFlag,
          id
        ]
      );

      const files = req.files || [];
      if (files.length > 0) {
        const [[{ imgCount }]] = await conn.execute(
          'SELECT COUNT(*) AS imgCount FROM costume_images WHERE costume_id = ?',
          [id]
        );
        for (let i = 0; i < files.length; i += 1) {
          const url = `/uploads/costumes/${files[i].filename}`;
          await conn.execute(
            'INSERT INTO costume_images (costume_id, image_url, is_primary, sort_order) VALUES (?, ?, ?, ?)',
            [id, url, Number(imgCount) === 0 && i === 0 ? 1 : 0, Number(imgCount) + i]
          );
        }
      }
    });

    const [updated] = await query(
      `SELECT c.*, cat.name AS category_name FROM costumes c INNER JOIN categories cat ON cat.id = c.category_id WHERE c.id = ?`,
      [id]
    );
    const [enriched] = await attachImagesToCostumes([updated]);

    res.json({
      success: true,
      message: 'Data kostum berhasil diperbarui.',
      costume: enriched
    });
  })
);

// Admin delete specific costume image
router.delete('/:id/images/:imageId', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id, imageId } = req.params;
  const rows = await query('SELECT id FROM costume_images WHERE id = ? AND costume_id = ?', [imageId, id]);
  if (!rows.length) {
    throw new AppError('Gambar tidak ditemukan.', 404);
  }
  await query('DELETE FROM costume_images WHERE id = ?', [imageId]);
  res.json({ success: true, message: 'Gambar kostum berhasil dihapus.' });
}));

// Admin archive or delete costume
router.patch('/:id/archive', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const rows = await query('SELECT id FROM costumes WHERE id = ?', [id]);
  if (!rows.length) {
    throw new AppError('Kostum tidak ditemukan.', 404);
  }
  await query("UPDATE costumes SET status = 'archived' WHERE id = ?", [id]);
  res.json({ success: true, message: 'Kostum berhasil diarsipkan.' });
}));

router.delete('/:id', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const rows = await query('SELECT id FROM costumes WHERE id = ?', [id]);
  if (!rows.length) {
    throw new AppError('Kostum tidak ditemukan.', 404);
  }

  const [{ cnt }] = await query('SELECT COUNT(*) AS cnt FROM booking_details WHERE costume_id = ?', [id]);
  if (Number(cnt) > 0) {
    await query("UPDATE costumes SET status = 'archived' WHERE id = ?", [id]);
    return res.json({
      success: true,
      archived: true,
      message: 'Kostum memiliki riwayat pemesanan sehingga diarsipkan secara otomatis agar riwayat tetap terjaga.'
    });
  }

  await query('DELETE FROM costumes WHERE id = ?', [id]);
  res.json({ success: true, archived: false, message: 'Kostum berhasil dihapus.' });
}));

export default router;
