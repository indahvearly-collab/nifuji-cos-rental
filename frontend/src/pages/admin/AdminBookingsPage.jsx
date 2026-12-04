import { useEffect, useState } from 'react';
import { Eye, X } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';

const TRANSITIONS = {
  'Menunggu Konfirmasi': ['Menunggu Pembayaran', 'Dikonfirmasi', 'Dibatalkan'],
  'Menunggu Pembayaran': ['Menunggu Verifikasi', 'Dikonfirmasi', 'Dibatalkan'],
  'Menunggu Verifikasi': ['Dikonfirmasi', 'Menunggu Pembayaran', 'Dibatalkan'],
  'Dikonfirmasi': ['Sedang Disewa', 'Dibatalkan'],
  'Sedang Disewa': ['Selesai'],
  'Selesai': [],
  'Dibatalkan': []
};

export function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [nextStatus, setNextStatus] = useState('');
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  async function load() {
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    if (search.trim()) params.set('search', search.trim());
    try {
      const res = await apiFetch(`/bookings/admin/list?${params.toString()}`);
      setBookings(res.bookings || []);
    } catch {
      // handled
    }
  }

  useEffect(() => {
    load();
  }, [statusFilter]);

  async function openDetail(id) {
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(`/bookings/${id}`);
      setSelected(res.booking);
      const allowed = TRANSITIONS[res.booking.status] || [];
      setNextStatus(allowed[0] || '');
      setNote('');
    } catch (error) {
      setErr(error.message);
    }
  }

  async function handleStatusUpdate(e) {
    e.preventDefault();
    if (!selected || !nextStatus) return;
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(`/bookings/admin/${selected.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus, note })
      });
      setMsg(res.message);
      await load();
      await openDetail(selected.id);
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-display text-xl font-bold text-slate-900">Manajemen Pesanan Pelanggan</h2>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Cari kode / pelanggan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="">Semua Status</option>
            {Object.keys(TRANSITIONS).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={load}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Pelanggan</th>
                <th className="px-4 py-3">Kostum</th>
                <th className="px-4 py-3">Periode Sewa</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-mono text-xs font-bold">{b.booking_code}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{b.customer_name}</p>
                    <p className="text-xs text-slate-500">{b.customer_phone}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {b.items.map((it) => `${it.character_name} (×${it.quantity})`).join(', ')}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {formatDate(b.start_date)} – {formatDate(b.end_date)} ({b.total_days}h)
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatRupiah(b.total_amount)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openDetail(b.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Kelola
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Tidak ada pesanan yang sesuai filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Management Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="font-mono text-xs font-bold text-brand-600">{selected.booking_code}</p>
                <h3 className="font-display text-xl font-bold text-slate-900">Detail & Ubah Status Pesanan</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-xl p-2 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={selected.status} />
                {selected.payment && <StatusBadge status={selected.payment.status} type="payment" />}
                <span className="text-xs text-slate-500">Pelanggan: {selected.customer_name} ({selected.customer_phone})</span>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                {selected.items.map((it) => (
                  <div key={it.id} className="flex justify-between py-1">
                    <span>{it.character_name} × {it.quantity} unit</span>
                    <span className="font-semibold">{formatRupiah(it.subtotal)}</span>
                  </div>
                ))}
                <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 font-bold">
                  <span>Total ({selected.total_days} hari)</span>
                  <span className="text-brand-600">{formatRupiah(selected.total_amount)}</span>
                </div>
              </div>

              {TRANSITIONS[selected.status]?.length > 0 ? (
                <form onSubmit={handleStatusUpdate} className="space-y-3 rounded-2xl border border-slate-200 p-4">
                  <h4 className="text-sm font-bold text-slate-900">Perbarui Status Pesanan</h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                    >
                      {TRANSITIONS[selected.status].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Catatan perubahan (opsional)"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    Simpan Status Baru
                  </button>
                </form>
              ) : (
                <p className="rounded-xl bg-slate-100 p-3 text-xs font-semibold text-slate-600">
                  Pesanan sudah berada pada status akhir ({selected.status}).
                </p>
              )}

              {msg && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</div>}
              {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div>}

              {selected.statusLogs?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Log Aktivitas Status</h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                    {selected.statusLogs.map((l) => (
                      <li key={l.id}>
                        <strong>{l.to_status}</strong> — {l.note} ({formatDate(l.created_at)})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
