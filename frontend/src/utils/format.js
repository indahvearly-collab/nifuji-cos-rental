export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
}

export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(d);
}

export function resolveAssetUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const apiBase = import.meta.env.VITE_API_URL || '/api';
  if (apiBase.startsWith('http')) {
    const origin = apiBase.replace(/\/api\/?$/, '');
    return `${origin}${url}`;
  }
  return url;
}

export const BOOKING_STATUS_COLORS = {
  'Menunggu Konfirmasi': 'bg-amber-100 text-amber-800 border-amber-200',
  'Menunggu Pembayaran': 'bg-orange-100 text-orange-800 border-orange-200',
  'Menunggu Verifikasi': 'bg-sky-100 text-sky-800 border-sky-200',
  'Dikonfirmasi': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Sedang Disewa': 'bg-purple-100 text-purple-800 border-purple-200',
  'Selesai': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Dibatalkan': 'bg-rose-100 text-rose-800 border-rose-200'
};

export const PAYMENT_STATUS_COLORS = {
  'Belum Dibayar': 'bg-slate-100 text-slate-700 border-slate-200',
  'Menunggu Verifikasi': 'bg-sky-100 text-sky-800 border-sky-200',
  'Lunas': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Ditolak': 'bg-rose-100 text-rose-800 border-rose-200'
};
