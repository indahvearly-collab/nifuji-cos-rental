import express from 'express';
import { query, withTransaction } from '../config/db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { getCostumeAvailability } from '../utils/availability.js';
import {
  BOOKING_STATUSES,
  calculateBookingTotals,
  calculateRentalDays,
  generateBookingCode,
  isValidDateString,
  isValidStatusTransition
} from '../utils/rentalMath.js';

const router = express.Router();

async function hydrateBookings(bookings) {
  if (!bookings.length) return [];
  const ids = bookings.map((b) => b.id);
  const placeholders = ids.map(() => '?').join(', ');

  const details = await query(
    `SELECT bd.*, c.character_name, c.series_title, c.size_info,
            (SELECT ci.image_url FROM costume_images ci WHERE ci.costume_id = c.id ORDER BY ci.is_primary DESC, ci.sort_order ASC LIMIT 1) AS costume_image
     FROM booking_details bd
     INNER JOIN costumes c ON c.id = bd.costume_id
     WHERE bd.booking_id IN (${placeholders})`,
    ids
  );

  const payments = await query(
    `SELECT id, booking_id, method, amount, proof_url, status, rejection_reason, verified_at, updated_at
     FROM payments
     WHERE booking_id IN (${placeholders})`,
    ids
  );

  const detailMap = new Map();
  for (const d of details) {
    if (!detailMap.has(d.booking_id)) detailMap.set(d.booking_id, []);
    detailMap.get(d.booking_id).push({
      ...d,
      quantity: Number(d.quantity),
      price_per_day: Number(d.price_per_day),
      subtotal: Number(d.subtotal)
    });
  }

  const paymentMap = new Map(
    payments.map((p) => [p.booking_id, { ...p, amount: Number(p.amount) }])
  );

  return bookings.map((b) => ({
    ...b,
    total_days: Number(b.total_days),
    total_amount: Number(b.total_amount),
    items: detailMap.get(b.id) || [],
    payment: paymentMap.get(b.id) || null
  }));
}

// Create booking (authenticated user)
router.post('/', authenticate, asyncHandler(async (req, res) => {
  const { startDate, endDate, items, notes, paymentMethod = 'Transfer Bank' } = req.body || {};

  if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
    throw new AppError('Tanggal mulai sewa dan tanggal kembali wajib diisi (YYYY-MM-DD).', 400);
  }

  const today = new Date().toISOString().slice(0, 10);
  if (startDate < today) {
    throw new AppError('Tanggal mulai sewa tidak boleh di masa lalu.', 400);
  }

  let totalDays;
  try {
    totalDays = calculateRentalDays(startDate, endDate);
  } catch (err) {
    throw new AppError(err.message, 400);
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError('Pilih minimal satu kostum untuk disewa.', 400);
  }

  // Merge duplicate costumeId entries if sent
  const mergedMap = new Map();
  for (const rawItem of items) {
    const costumeId = Number(rawItem.costumeId);
    const qty = Number(rawItem.quantity);
    if (!Number.isInteger(costumeId) || costumeId <= 0 || !Number.isInteger(qty) || qty < 1) {
      throw new AppError('Data kostum atau jumlah unit tidak valid.', 400);
    }
    mergedMap.set(costumeId, (mergedMap.get(costumeId) || 0) + qty);
  }

  const bookingId = await withTransaction(async (conn) => {
    const validatedItems = [];
    for (const [costumeId, quantity] of mergedMap.entries()) {
      const avail = await getCostumeAvailability(conn, costumeId, startDate, endDate, true);
      if (!avail) {
        throw new AppError(`Kostum dengan ID ${costumeId} tidak ditemukan.`, 404);
      }
      if (avail.costume.status !== 'active') {
        throw new AppError(`Kostum "${avail.costume.character_name}" sedang tidak aktif dan tidak dapat disewa.`, 400);
      }
      if (quantity > avail.availableStock) {
        throw new AppError(
          `Stok "${avail.costume.character_name}" tidak mencukupi pada tanggal ${startDate} s/d ${endDate}. Tersisa ${avail.availableStock} unit.`,
          409
        );
      }
      validatedItems.push({
        costumeId,
        quantity,
        dailyPrice: Number(avail.costume.daily_price)
      });
    }

    const totals = calculateBookingTotals(validatedItems, totalDays);
    const bookingCode = generateBookingCode();
    const initialStatus = 'Menunggu Pembayaran';

    const [bookingRes] = await conn.execute(
      `INSERT INTO bookings (user_id, booking_code, start_date, end_date, total_days, total_amount, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        bookingCode,
        startDate,
        endDate,
        totals.totalDays,
        totals.totalAmount,
        notes?.trim() || null,
        initialStatus
      ]
    );
    const newBookingId = bookingRes.insertId;

    for (const item of totals.items) {
      await conn.execute(
        `INSERT INTO booking_details (booking_id, costume_id, quantity, price_per_day, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [newBookingId, item.costumeId, item.quantity, item.pricePerDay, item.subtotal]
      );
    }

    await conn.execute(
      `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
       VALUES (?, NULL, ?, ?, ?)`,
      [newBookingId, initialStatus, req.user.id, 'Pesanan dibuat oleh pelanggan']
    );

    const allowedMethods = ['Transfer Bank', 'QRIS', 'E-Wallet'];
    const method = allowedMethods.includes(paymentMethod) ? paymentMethod : 'Transfer Bank';

    await conn.execute(
      `INSERT INTO payments (booking_id, method, amount, status)
       VALUES (?, ?, ?, 'Belum Dibayar')`,
      [newBookingId, method, totals.totalAmount]
    );

    return newBookingId;
  });

  const rows = await query('SELECT * FROM bookings WHERE id = ?', [bookingId]);
  const [booking] = await hydrateBookings(rows);

  res.status(201).json({
    success: true,
    message: 'Pesanan berhasil dibuat. Silakan lakukan pembayaran dan unggah bukti transfer.',
    booking
  });
}));

// Logged-in customer's own bookings
router.get('/my', authenticate, asyncHandler(async (req, res) => {
  const rows = await query(
    'SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC, id DESC',
    [req.user.id]
  );
  const bookings = await hydrateBookings(rows);
  res.json({ success: true, bookings });
}));

// Admin list all bookings
router.get('/admin/list', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const conditions = [];
  const params = [];

  if (status && BOOKING_STATUSES.includes(status)) {
    conditions.push('b.status = ?');
    params.push(status);
  }
  if (search?.trim()) {
    conditions.push('(b.booking_code LIKE ? OR u.name LIKE ? OR u.email LIKE ?)');
    const kw = `%${search.trim()}%`;
    params.push(kw, kw, kw);
  }

  const whereSql = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = await query(
    `SELECT b.*, u.name AS customer_name, u.email AS customer_email, u.phone AS customer_phone
     FROM bookings b
     INNER JOIN users u ON u.id = b.user_id
     ${whereSql}
     ORDER BY b.created_at DESC, b.id DESC`,
    params
  );

  const bookings = await hydrateBookings(rows);
  res.json({ success: true, bookings });
}));

// Booking detail (owner or admin)
router.get('/:id', authenticate, asyncHandler(async (req, res) => {
  const { id } = req.params;
  const rows = await query(
    `SELECT b.*, u.name AS customer_name, u.email AS customer_email, u.phone AS customer_phone, u.address AS customer_address
     FROM bookings b
     INNER JOIN users u ON u.id = b.user_id
     WHERE b.id = ? LIMIT 1`,
    [id]
  );
  const row = rows[0];
  if (!row) {
    throw new AppError('Pesanan tidak ditemukan.', 404);
  }
  if (req.user.role !== 'admin' && row.user_id !== req.user.id) {
    throw new AppError('Anda tidak memiliki akses ke pesanan ini.', 403);
  }

  const [booking] = await hydrateBookings([row]);
  const statusLogs = await query(
    `SELECT l.id, l.from_status, l.to_status, l.note, l.created_at, u.name AS changed_by_name
     FROM booking_status_logs l
     LEFT JOIN users u ON u.id = l.changed_by
     WHERE l.booking_id = ?
     ORDER BY l.created_at ASC, l.id ASC`,
    [id]
  );

  res.json({
    success: true,
    booking: {
      ...booking,
      statusLogs
    }
  });
}));

// Customer cancel own booking before confirmed
router.patch('/:id/cancel', authenticate, asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body || {};

  await withTransaction(async (conn) => {
    const [rows] = await conn.execute('SELECT * FROM bookings WHERE id = ? LIMIT 1 FOR UPDATE', [id]);
    const booking = rows[0];
    if (!booking) {
      throw new AppError('Pesanan tidak ditemukan.', 404);
    }
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      throw new AppError('Anda tidak berhak membatalkan pesanan ini.', 403);
    }
    if (!['Menunggu Konfirmasi', 'Menunggu Pembayaran'].includes(booking.status)) {
      throw new AppError('Pesanan yang sudah diproses atau dikonfirmasi hanya dapat dibatalkan oleh admin.', 400);
    }

    await conn.execute("UPDATE bookings SET status = 'Dibatalkan' WHERE id = ?", [id]);
    await conn.execute(
      `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
       VALUES (?, ?, 'Dibatalkan', ?, ?)`,
      [id, booking.status, req.user.id, reason?.trim() || 'Dibatalkan oleh pelanggan']
    );
  });

  res.json({ success: true, message: 'Pesanan berhasil dibatalkan.' });
}));

// Admin update booking status with workflow validation & stock check
router.patch('/admin/:id/status', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status: nextStatus, note } = req.body || {};

  if (!BOOKING_STATUSES.includes(nextStatus)) {
    throw new AppError('Status pesanan tidak valid.', 400);
  }

  await withTransaction(async (conn) => {
    const [rows] = await conn.execute('SELECT * FROM bookings WHERE id = ? LIMIT 1 FOR UPDATE', [id]);
    const booking = rows[0];
    if (!booking) {
      throw new AppError('Pesanan tidak ditemukan.', 404);
    }
    if (booking.status === nextStatus) {
      return;
    }
    if (!isValidStatusTransition(booking.status, nextStatus)) {
      throw new AppError(
        `Perubahan status dari "${booking.status}" ke "${nextStatus}" tidak diizinkan oleh alur sistem.`,
        400
      );
    }

    // Double check stock availability when confirming a booking
    if (nextStatus === 'Dikonfirmasi') {
      const [details] = await conn.execute(
        'SELECT costume_id, quantity FROM booking_details WHERE booking_id = ?',
        [id]
      );
      for (const item of details) {
        const avail = await getCostumeAvailability(
          conn,
          item.costume_id,
          booking.start_date,
          booking.end_date,
          true,
          booking.id
        );
        if (!avail || avail.costume.status !== 'active' || item.quantity > avail.availableStock) {
          throw new AppError(
            `Stok kostum "${avail?.costume?.character_name || item.costume_id}" tidak mencukupi untuk mengonfirmasi pesanan pada periode tersebut.`,
            409
          );
        }
      }
    }

    await conn.execute('UPDATE bookings SET status = ? WHERE id = ?', [nextStatus, id]);
    await conn.execute(
      `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
       VALUES (?, ?, ?, ?, ?)`,
      [id, booking.status, nextStatus, req.user.id, note?.trim() || `Status diubah menjadi ${nextStatus}`]
    );
  });

  res.json({ success: true, message: `Status pesanan berhasil diperbarui menjadi "${nextStatus}".` });
}));

export default router;
