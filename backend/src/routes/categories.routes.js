import express from 'express';
import { query } from '../config/db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { slugify } from '../utils/rentalMath.js';

const router = express.Router();

router.get('/', asyncHandler(async (_req, res) => {
  const rows = await query(`
    SELECT c.id, c.name, c.slug, c.description, c.created_at,
           COUNT(CASE WHEN cos.status = 'active' THEN 1 END) AS active_costume_count,
           COUNT(cos.id) AS total_costume_count
    FROM categories c
    LEFT JOIN costumes cos ON cos.category_id = c.id
    GROUP BY c.id
    ORDER BY c.name ASC
  `);
  res.json({ success: true, categories: rows });
}));

router.post('/', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { name, description } = req.body || {};
  if (!name?.trim()) {
    throw new AppError('Nama kategori wajib diisi.', 400);
  }
  const slug = slugify(name);
  if (!slug) {
    throw new AppError('Nama kategori tidak valid.', 400);
  }

  const result = await query(
    'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
    [name.trim(), slug, description?.trim() || null]
  );

  const [created] = await query('SELECT * FROM categories WHERE id = ?', [result.insertId]);
  res.status(201).json({
    success: true,
    message: 'Kategori berhasil ditambahkan.',
    category: created
  });
}));

router.put('/:id', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body || {};
  if (!name?.trim()) {
    throw new AppError('Nama kategori wajib diisi.', 400);
  }
  const existing = await query('SELECT id FROM categories WHERE id = ?', [id]);
  if (!existing.length) {
    throw new AppError('Kategori tidak ditemukan.', 404);
  }

  await query(
    'UPDATE categories SET name = ?, slug = ?, description = ? WHERE id = ?',
    [name.trim(), slugify(name), description?.trim() || null, id]
  );

  const [updated] = await query('SELECT * FROM categories WHERE id = ?', [id]);
  res.json({
    success: true,
    message: 'Kategori berhasil diperbarui.',
    category: updated
  });
}));

router.delete('/:id', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const existing = await query('SELECT id FROM categories WHERE id = ?', [id]);
  if (!existing.length) {
    throw new AppError('Kategori tidak ditemukan.', 404);
  }

  const [{ cnt }] = await query('SELECT COUNT(*) AS cnt FROM costumes WHERE category_id = ?', [id]);
  if (Number(cnt) > 0) {
    throw new AppError(
      `Kategori tidak dapat dihapus karena masih digunakan oleh ${cnt} kostum. Pindahkan atau hapus kostum terlebih dahulu.`,
      409
    );
  }

  await query('DELETE FROM categories WHERE id = ?', [id]);
  res.json({
    success: true,
    message: 'Kategori berhasil dihapus.'
  });
}));

export default router;
