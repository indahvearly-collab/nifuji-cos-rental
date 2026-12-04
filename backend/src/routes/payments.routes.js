import express from 'express';
import { query, withTransaction } from '../config/db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { uploadPaymentProof } from '../middleware/upload.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { getCostumeAvailability } from '../utils/availability.js';

const router = express.Router();

router.get('/instructions', (_req, res) => {
  res.json({
    success: true,
    note: 'Pembayaran dilakukan secara transfer manual dan diverifikasi oleh admin (tidak menggunakan payment gateway otomatis).',
    methods: [
      {
        code: 'Transfer Bank',
        label: 'Transfer Bank BCA',
        accountNumber: '1234-5678-90',
        accountName: 'Nifuji Cos Rental Studio'
      },
      {
        code: 'E-Wallet',
        label: 'DANA / OVO / GoPay',
        accountNumber: '0812-3456-7890',
        accountName: 'Nifuji Cos Rental'
      },
      {
        code: 'QRIS',
        label: 'QRIS Nifuji Cos Rental',
        accountNumber: 'NMID: ID102030405060 (Konfirmasi via bukti transfer)',
        accountName: 'Nifuji Cos Rental'
      }
    ]
  });
});

// Customer uploads manual payment proof
router.post(
  '/:bookingId/proof',
  authenticate,
  uploadPaymentProof.single('proof'),
  asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const { method } = req.body || {};

    if (!req.file) {
      throw new AppError('File bukti pembayaran wajib diunggah.', 400);
    }

    const proofUrl = `/uploads/payments/${req.file.filename}`;

    await withTransaction(async (conn) => {
      const [bookingRows] = await conn.execute(
        'SELECT * FROM bookings WHERE id = ? LIMIT 1 FOR UPDATE',
        [bookingId]
      );
      const booking = bookingRows[0];
      if (!booking) {
        throw new AppError('Pesanan tidak ditemukan.', 404);
      }
      if (booking.user_id !== req.user.id && req.user.role !== 'admin') {
        throw new AppError('Anda tidak memiliki akses untuk mengunggah bukti pembayaran pesanan ini.', 403);
      }
      if (['Dibatalkan', 'Selesai', 'Sedang Disewa'].includes(booking.status)) {
        throw new AppError('Pesanan ini tidak lagi menerima unggahan bukti pembayaran.', 400);
      }

      const allowedMethods = ['Transfer Bank', 'QRIS', 'E-Wallet'];
      const selectedMethod = allowedMethods.includes(method) ? method : null;

      await conn.execute(
        `UPDATE payments
         SET proof_url = ?,
             method = COALESCE(?, method),
             status = 'Menunggu Verifikasi',
             rejection_reason = NULL
         WHERE booking_id = ?`,
        [proofUrl, selectedMethod, bookingId]
      );

      if (booking.status !== 'Menunggu Verifikasi') {
        await conn.execute("UPDATE bookings SET status = 'Menunggu Verifikasi' WHERE id = ?", [bookingId]);
        await conn.execute(
          `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
           VALUES (?, ?, 'Menunggu Verifikasi', ?, 'Pelanggan mengunggah bukti pembayaran')`,
          [bookingId, booking.status, req.user.id]
        );
      }
    });

    res.json({
      success: true,
      message: 'Bukti pembayaran berhasil diunggah dan sedang menunggu verifikasi admin.',
      proofUrl
    });
  })
);

// Admin list all payments
router.get('/admin/list', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { status } = req.query;
  const params = [];
  let whereSql = '';
  if (status) {
    whereSql = 'WHERE p.status = ?';
    params.push(status);
  }

  const rows = await query(
    `SELECT p.*, b.booking_code, b.status AS booking_status, b.start_date, b.end_date,
            u.name AS customer_name, u.email AS customer_email, u.phone AS customer_phone
     FROM payments p
     INNER JOIN bookings b ON b.id = p.booking_id
     INNER JOIN users u ON u.id = b.user_id
     ${whereSql}
     ORDER BY FIELD(p.status, 'Menunggu Verifikasi', 'Belum Dibayar', 'Ditolak', 'Lunas'), p.updated_at DESC`,
    params
  );

  res.json({
    success: true,
    payments: rows.map((p) => ({ ...p, amount: Number(p.amount) }))
  });
}));

// Admin approve or reject payment
router.patch('/admin/:id/verify', authenticate, requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { decision, note } = req.body || {};

  if (!['approve', 'reject'].includes(decision)) {
    throw new AppError('Keputusan verifikasi harus berupa "approve" atau "reject".', 400);
  }
  if (decision === 'reject' && !note?.trim()) {
    throw new AppError('Alasan penolakan wajib diisi saat menolak bukti pembayaran.', 400);
  }

  await withTransaction(async (conn) => {
    const [pRows] = await conn.execute('SELECT * FROM payments WHERE id = ? LIMIT 1 FOR UPDATE', [id]);
    const payment = pRows[0];
    if (!payment) {
      throw new AppError('Data pembayaran tidak ditemukan.', 404);
    }

    const [bRows] = await conn.execute('SELECT * FROM bookings WHERE id = ? LIMIT 1 FOR UPDATE', [payment.booking_id]);
    const booking = bRows[0];

    if (decision === 'approve') {
      // Ensure stock is still valid before confirming booking
      const [details] = await conn.execute(
        'SELECT costume_id, quantity FROM booking_details WHERE booking_id = ?',
        [booking.id]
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
            `Stok kostum "${avail?.costume?.character_name || item.costume_id}" tidak lagi mencukupi pada periode sewa ini.`,
            409
          );
        }
      }

      await conn.execute(
        `UPDATE payments
         SET status = 'Lunas', rejection_reason = NULL, verified_by = ?, verified_at = NOW()
         WHERE id = ?`,
        [req.user.id, id]
      );

      if (['Menunggu Konfirmasi', 'Menunggu Pembayaran', 'Menunggu Verifikasi'].includes(booking.status)) {
        await conn.execute("UPDATE bookings SET status = 'Dikonfirmasi' WHERE id = ?", [booking.id]);
        await conn.execute(
          `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
           VALUES (?, ?, 'Dikonfirmasi', ?, ?)`,
          [booking.id, booking.status, req.user.id, note?.trim() || 'Pembayaran diverifikasi & lunas']
        );
      }
    } else {
      await conn.execute(
        `UPDATE payments
         SET status = 'Ditolak', rejection_reason = ?, verified_by = ?, verified_at = NOW()
         WHERE id = ?`,
        [note.trim(), req.user.id, id]
      );

      if (booking.status === 'Menunggu Verifikasi') {
        await conn.execute("UPDATE bookings SET status = 'Menunggu Pembayaran' WHERE id = ?", [booking.id]);
        await conn.execute(
          `INSERT INTO booking_status_logs (booking_id, from_status, to_status, changed_by, note)
           VALUES (?, ?, 'Menunggu Pembayaran', ?, ?)`,
          [booking.id, booking.status, req.user.id, `Pembayaran ditolak: ${note.trim()}`]
        );
      }
    }
  });

  res.json({
    success: true,
    message: decision === 'approve'
      ? 'Pembayaran disetujui (Lunas) dan pesanan telah dikonfirmasi.'
      : 'Bukti pembayaran ditolak. Pelanggan dapat mengunggah ulang bukti yang valid.'
  });
}));

export default router;
