import express from 'express';
import { query } from '../config/db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.use(authenticate, requireRole('admin'));

router.get('/dashboard', asyncHandler(async (_req, res) => {
  const [[costumeStats]] = await Promise.all([
    query(`
      SELECT COUNT(*) AS total_costumes,
             SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_costumes,
             COALESCE(SUM(CASE WHEN status = 'active' THEN stock ELSE 0 END), 0) AS total_active_units
      FROM costumes
    `)
  ]);

  const [[categoryStats]] = [await query('SELECT COUNT(*) AS total_categories FROM categories')];
  const [[customerStats]] = [await query("SELECT COUNT(*) AS total_customers FROM users WHERE role = 'customer'")];
  const [[bookingStats]] = [await query(`
    SELECT COUNT(*) AS total_bookings,
           SUM(CASE WHEN status IN ('Menunggu Konfirmasi','Menunggu Pembayaran','Menunggu Verifikasi') THEN 1 ELSE 0 END) AS pending_bookings,
           SUM(CASE WHEN status IN ('Dikonfirmasi','Sedang Disewa') THEN 1 ELSE 0 END) AS active_rentals,
           SUM(CASE WHEN status = 'Selesai' THEN 1 ELSE 0 END) AS completed_bookings
    FROM bookings
  `)];
  const [[paymentStats]] = [await query(`
    SELECT COUNT(*) AS total_payments,
           SUM(CASE WHEN status = 'Menunggu Verifikasi' THEN 1 ELSE 0 END) AS pending_verifications,
           COALESCE(SUM(CASE WHEN status = 'Lunas' THEN amount ELSE 0 END), 0) AS total_revenue
    FROM payments
  `)];

  const recentBookings = await query(`
    SELECT b.id, b.booking_code, b.start_date, b.end_date, b.total_amount, b.status, b.created_at,
           u.name AS customer_name, u.phone AS customer_phone,
           p.status AS payment_status
    FROM bookings b
    INNER JOIN users u ON u.id = b.user_id
    LEFT JOIN payments p ON p.booking_id = b.id
    ORDER BY b.created_at DESC, b.id DESC
    LIMIT 6
  `);

  const statusBreakdown = await query(`
    SELECT status, COUNT(*) AS total
    FROM bookings
    GROUP BY status
    ORDER BY total DESC
  `);

  res.json({
    success: true,
    summary: {
      totalCostumes: Number(costumeStats.total_costumes || 0),
      activeCostumes: Number(costumeStats.active_costumes || 0),
      totalActiveUnits: Number(costumeStats.total_active_units || 0),
      totalCategories: Number(categoryStats.total_categories || 0),
      totalCustomers: Number(customerStats.total_customers || 0),
      totalBookings: Number(bookingStats.total_bookings || 0),
      pendingBookings: Number(bookingStats.pending_bookings || 0),
      activeRentals: Number(bookingStats.active_rentals || 0),
      completedBookings: Number(bookingStats.completed_bookings || 0),
      pendingVerifications: Number(paymentStats.pending_verifications || 0),
      totalRevenue: Number(paymentStats.total_revenue || 0)
    },
    recentBookings: recentBookings.map((b) => ({ ...b, total_amount: Number(b.total_amount) })),
    statusBreakdown: statusBreakdown.map((s) => ({ ...s, total: Number(s.total) }))
  });
}));

router.get('/customers', asyncHandler(async (_req, res) => {
  const customers = await query(`
    SELECT u.id, u.name, u.email, u.phone, u.address, u.created_at,
           COUNT(b.id) AS total_bookings,
           COALESCE(SUM(CASE WHEN p.status = 'Lunas' THEN p.amount ELSE 0 END), 0) AS total_spent
    FROM users u
    LEFT JOIN bookings b ON b.user_id = u.id
    LEFT JOIN payments p ON p.booking_id = b.id
    WHERE u.role = 'customer'
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `);

  res.json({
    success: true,
    customers: customers.map((c) => ({
      ...c,
      total_bookings: Number(c.total_bookings),
      total_spent: Number(c.total_spent)
    }))
  });
}));

export default router;
