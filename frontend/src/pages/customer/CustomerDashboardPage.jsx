import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';

export function CustomerDashboardPage() {
  const [bookings, setBookings] = useState([]);
  const [eligibleCount, setEligibleCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [bRes, rRes] = await Promise.all([
          apiFetch('/bookings/my'),
          apiFetch('/reviews/my')
        ]);
        setBookings(bRes.bookings || []);
        setEligibleCount((rRes.eligibleItems || []).length);
      } catch {
        // graceful fallback
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const activeBookings = bookings.filter(
    (b) => !['Selesai', 'Dibatalkan'].includes(b.status)
  );
  const completedBookings = bookings.filter((b) => b.status === 'Selesai');

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pesanan Aktif</span>
            <Clock className="h-5 w-5 text-brand-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {activeBookings.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Sedang diproses atau disewa</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pesanan Selesai</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {completedBookings.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Riwayat penyewaan berhasil</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Menunggu Ulasan Anda</span>
            <Sparkles className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {eligibleCount}
          </p>
          <Link to="/dashboard/reviews" className="mt-1 inline-block text-xs font-semibold text-brand-600 hover:underline">
            Tulis ulasan →
          </Link>
        </div>
      </div>

      {/* Active orders list */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">Pesanan Aktif Terkini</h2>
          <Link to="/dashboard/bookings" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            Lihat Semua Riwayat <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-4 h-32 animate-pulse rounded-xl bg-slate-100" />
        ) : activeBookings.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-slate-300" />
            <p className="mt-2 text-sm text-slate-600">Anda belum memiliki pesanan aktif saat ini.</p>
            <Link
              to="/catalog"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700"
            >
              Jelajahi Katalog Kostum
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {activeBookings.slice(0, 5).map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900">{b.booking_code}</span>
                    <StatusBadge status={b.status} />
                    {b.payment && <StatusBadge status={b.payment.status} type="payment" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {b.items.map((it) => `${it.character_name} (×${it.quantity})`).join(', ')} •{' '}
                    {formatDate(b.start_date)} s/d {formatDate(b.end_date)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-slate-900">{formatRupiah(b.total_amount)}</span>
                  <Link
                    to="/dashboard/bookings"
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                  >
                    Kelola
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
