import crypto from 'crypto';

export const BOOKING_STATUSES = [
  'Menunggu Konfirmasi',
  'Menunggu Pembayaran',
  'Menunggu Verifikasi',
  'Dikonfirmasi',
  'Sedang Disewa',
  'Selesai',
  'Dibatalkan'
];

export const PAYMENT_STATUSES = [
  'Belum Dibayar',
  'Menunggu Verifikasi',
  'Lunas',
  'Ditolak'
];

export const ACTIVE_STOCK_STATUSES = [
  'Menunggu Konfirmasi',
  'Menunggu Pembayaran',
  'Menunggu Verifikasi',
  'Dikonfirmasi',
  'Sedang Disewa'
];

export const ALLOWED_TRANSITIONS = {
  'Menunggu Konfirmasi': ['Menunggu Pembayaran', 'Dikonfirmasi', 'Dibatalkan'],
  'Menunggu Pembayaran': ['Menunggu Verifikasi', 'Dikonfirmasi', 'Dibatalkan'],
  'Menunggu Verifikasi': ['Dikonfirmasi', 'Menunggu Pembayaran', 'Dibatalkan'],
  'Dikonfirmasi': ['Sedang Disewa', 'Dibatalkan'],
  'Sedang Disewa': ['Selesai'],
  'Selesai': [],
  'Dibatalkan': []
};

export function isValidDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function calculateRentalDays(startDate, endDate) {
  if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
    throw new Error('Format tanggal sewa tidak valid (gunakan YYYY-MM-DD).');
  }
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const diffMs = end.getTime() - start.getTime();
  if (diffMs < 0) {
    throw new Error('Tanggal pengembalian harus sama dengan atau setelah tanggal mulai sewa.');
  }
  return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
}

export function calculateBookingTotals(items, totalDays) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Minimal satu kostum harus dipilih.');
  }
  if (!Number.isInteger(totalDays) || totalDays < 1) {
    throw new Error('Durasi sewa minimal 1 hari.');
  }

  let totalAmount = 0;
  const computedItems = items.map((item) => {
    const qty = Number(item.quantity);
    const price = Number(item.dailyPrice);
    if (!Number.isInteger(qty) || qty < 1) {
      throw new Error('Jumlah unit kostum harus berupa bilangan bulat minimal 1.');
    }
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Harga sewa kostum tidak valid.');
    }
    const subtotal = Number((price * qty * totalDays).toFixed(2));
    totalAmount = Number((totalAmount + subtotal).toFixed(2));
    return {
      ...item,
      quantity: qty,
      pricePerDay: Number(price.toFixed(2)),
      subtotal
    };
  });

  return {
    totalDays,
    totalAmount,
    items: computedItems
  };
}

export function computeAvailableStock(totalStock, overlappingReservedQty) {
  const stock = Math.max(0, Number(totalStock) || 0);
  const reserved = Math.max(0, Number(overlappingReservedQty) || 0);
  return Math.max(0, stock - reserved);
}

export function isValidStatusTransition(fromStatus, toStatus) {
  if (!ALLOWED_TRANSITIONS[fromStatus]) {
    return false;
  }
  return ALLOWED_TRANSITIONS[fromStatus].includes(toStatus);
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function generateBookingCode(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `NFJ-${y}${m}${d}-${suffix}`;
}
