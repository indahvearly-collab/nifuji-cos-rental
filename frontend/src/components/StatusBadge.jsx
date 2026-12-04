import { BOOKING_STATUS_COLORS, PAYMENT_STATUS_COLORS } from '../utils/format';

export function StatusBadge({ status, type = 'booking' }) {
  const map = type === 'payment' ? PAYMENT_STATUS_COLORS : BOOKING_STATUS_COLORS;
  const classes = map[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${classes}`}>
      {status}
    </span>
  );
}
