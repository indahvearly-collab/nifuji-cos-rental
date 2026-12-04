import { ACTIVE_STOCK_STATUSES, computeAvailableStock } from './rentalMath.js';

const STATUS_PLACEHOLDERS = ACTIVE_STOCK_STATUSES.map(() => '?').join(', ');

/**
 * Menghitung jumlah unit kostum yang sedang ter-reservasi pada rentang tanggal [startDate, endDate].
 * Jika excludeBookingId diisi, pesanan tersebut dikecualikan (berguna saat re-verifikasi).
 */
export async function getReservedQuantity(executor, costumeId, startDate, endDate, excludeBookingId = null) {
  const params = [costumeId, ...ACTIVE_STOCK_STATUSES, endDate, startDate];
  let excludeSql = '';
  if (excludeBookingId) {
    excludeSql = ' AND b.id <> ?';
    params.push(excludeBookingId);
  }

  const sql = `
    SELECT COALESCE(SUM(bd.quantity), 0) AS reserved_qty
    FROM booking_details bd
    INNER JOIN bookings b ON b.id = bd.booking_id
    WHERE bd.costume_id = ?
      AND b.status IN (${STATUS_PLACEHOLDERS})
      AND b.start_date <= ?
      AND b.end_date >= ?
      ${excludeSql}
  `;
  const [rows] = await executor.execute(sql, params);
  return Number(rows[0]?.reserved_qty || 0);
}

/**
 * Mengembalikan info stok dan sisa unit tersedia pada rentang tanggal [startDate, endDate].
 */
export async function getCostumeAvailability(executor, costumeId, startDate, endDate, lockRow = false, excludeBookingId = null) {
  const lockClause = lockRow ? ' FOR UPDATE' : '';
  const [rows] = await executor.execute(
    `SELECT id, character_name, series_title, daily_price, stock, status
     FROM costumes WHERE id = ? LIMIT 1${lockClause}`,
    [costumeId]
  );
  const costume = rows[0];
  if (!costume) {
    return null;
  }
  const reservedQty = await getReservedQuantity(executor, costumeId, startDate, endDate, excludeBookingId);
  const availableStock = costume.status === 'active'
    ? computeAvailableStock(costume.stock, reservedQty)
    : 0;

  return {
    costume,
    totalStock: Number(costume.stock),
    reservedQty,
    availableStock
  };
}
