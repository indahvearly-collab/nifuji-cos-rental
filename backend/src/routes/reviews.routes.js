import express from 'express';
import { query } from '../config/db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Public approved reviews for landing page & social proof
router.get('/public', asyncHandler(async (_req, res) => {
  const reviews = await query(
    `SELECT r.id, r.rating, r.comment, r.created_at,
            u.name AS customer_name,
            c.id AS costume_id, c.character_name, c.series_title
     FROM reviews r
     INNER JOIN users u ON u.id = r.user_id
     INNER JOIN costumes c ON c.id = r.costume_id
     WHERE r.moderation_status = 'approved'
     ORDER BY r.created_at DESC
     LIMIT 12`
  );
  res.json({ success: true, reviews });
}));

// Customer: view own submitted reviews + completed items eligible for review
router.get('/my', authenticate, asyncHandler(async (req, res) => {
  const myReviews = await query(
    `SELECT r.*, c.character_name, c.series_title, b.booking_code
     FROM reviews r
     INNER JOIN costumes c ON c.id = r.costume_id
     INNER JOIN bookings b ON b.id = r.booking_id
     WHERE r.user_id = ?
     ORDER BY r.created_at DESC`,
    [req.user.id]
  );

  const eligibleItems = await query(
    `SELECT b.id AS booking_id, b.booking_code, b.end_date,
            bd.costume_id, c.character_name, c.series_title,
            (SELECT ci.image_url FROM costume_images ci WHERE ci.costume_id = c.id ORDER BY ci.is_primary DESC, ci.sort_order ASC LIMIT 1) AS costume_image
     FROM bookings b
     INNER JOIN booking_details bd ON bd.booking_id = b.id
     INNER JOIN costumes c ON c.id = bd.costume_id
     LEFT JOIN reviews r ON r.booking_id = b.id AND r.costume_id = bd.costume_id
     WHERE b.user_id = ?
       AND b.status = 'Selesai'
       AND r.id IS NULL
     ORDER BY b.end_date DESC`,
    [req.user.id]
  );

  res.json({ success: true, reviews: myReviews, eligibleItems });
}));

// Customer: submit review only for completed booking
router.post('/', authenticate, asyncHandler(async (req, res) => {
  const { bookingId, costumeId, rating, comment } = req.body || {};
  const parsedRating = Number(rating);

  if (!bookingId || !costumeId || !Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5 || !comment?.trim()) {
    throw new AppError('Pesanan, kostum, rating (1-5), dan komentar ulasan wajib diisi.', 400);
  }

  const [booking] = await query(
    'SELECT id, user_id, status FROM bookings WHERE id = ? LIMIT 1',
    [Number(bookingId)]
  );
  if (!booking) {
    throw new AppError('Pesanan tidak ditemukan.', 404);
  }
  if (booking.user_id !== req.user.id) {
    throw new AppError('Anda hanya dapat mengulas pesanan milik Anda sendiri.', 403);
  }
  if (booking.status !== 'Selesai') {
    throw new AppError('Ulasan hanya dapat diberikan setelah pesanan berstatus Selesai.', 400);
  }

  const [detail] = await query(
    'SELECT id FROM booking_details WHERE booking_id = ? AND costume_id = ? LIMIT 1',
    [Number(bookingId), Number(costumeId)]
  );
  if (!detail) {
    throw new AppError('Kostum tersebut tidak termasuk dalam pesanan ini.', 400);
  }

  const [existing] = await query(
    'SELECT id FROM reviews WHERE booking_id = ? AND costume_id = ? LIMIT 1',
    [Number(bookingId), Number(costumeId)]
  );
  if (existing) {
    throw new AppError('Anda sudah memberikan ulasan untuk kostum pada pesanan ini.', 409);
  }

  const result = await query(
    `INSERT INTO reviews (user_id, booking_id, costume_id, rating, comment, moderation_status)
     VALUES (?, ?, ?, ?, ?, 'approved')`,
    [req.user.id, Number(bookingId), Number(costumeId), parsedRating, comment.trim()]
  );

  const [created] = await query('SELECT * FROM reviews WHERE id = ?', [result.insertId]);
  res.status(201).json({
    success: true,
    message: 'Terima kasih! Ulasan Anda berhasil dikirim.',
    review: created
  });
}));

// Admin: list all reviews
router.get('/admin/list', authenticate, requireRole('admin'), asyncHandler(async (_req, res) => {
  const reviews = await query(
    `SELECT r.*, u.name AS customer_name, u.email AS customer_email,
            c.character_name, c.series_title, b.booking_code
     FROM reviews r
     INNER JOIN users u ON u.id = r.user_id
     INNER JOIN costumes c ON c.id = r.costume_id
     INNER JOIN bookings b ON b.id = r.booking_id
     ORDER BY r.created_at DESC`
  );
  res.json({ success: true, reviews });
}));

// Admin: moderate review (approved / hidden)
router.patch('/admin/:id/moderation', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  if (!['approved', 'hidden'].includes(status)) {
    throw new AppError('Status moderasi harus "approved" atau "hidden".', 400);
  }

  const existing = await query('SELECT id FROM reviews WHERE id = ?', [id]);
  if (!existing.length) {
    throw new AppError('Ulasan tidak ditemukan.', 404);
  }

  await query('UPDATE reviews SET moderation_status = ? WHERE id = ?', [status, id]);
  res.json({
    success: true,
    message: status === 'approved' ? 'Ulasan ditampilkan ke publik.' : 'Ulasan disembunyikan dari publik.'
  });
}));

export default router;
