import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Tags, Users, ClipboardList, CreditCard, Wallet } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';

export function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/admin/dashboard')
      .then((res) => setData(res))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />;
  }

  const s = data?.summary || {};
  const cards = [
    { label: 'Kostum Aktif / Total', value: `${s.activeCostumes || 0} / ${s.totalCostumes || 0}`, sub: `${s.totalActiveUnits || 0} unit siap sewa`, icon: Shirt, to: '/admin/costumes' },
    { label: 'Kategori', value: s.totalCategories || 0, sub: 'Kelompok kostum', icon: Tags, to: '/admin/categories' },
    { label: 'Pelanggan Terdaftar', value: s.totalCustomers || 0, sub: 'Akun pelanggan aktif', icon: Users, to: '/admin/customers' },
    { label: 'Total Pesanan', value: s.totalBookings || 0, sub: `${s.activeRentals || 0} aktif / disewa`, icon: ClipboardList, to: '/admin/bookings' },
    { label: 'Verifikasi Pembayaran', value: s.pendingVerifications || 0, sub: 'Menunggu dicek admin', icon: CreditCard, to: '/admin/payments' },
    { label: 'Pendapatan Lunas', value: formatRupiah(s.totalRevenue || 0), sub: `${s.completedBookings || 0} pesanan selesai`, icon: Wallet, to: '/admin/payments' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{c.label}</span>
              <c.icon className="h-5 w-5 text-brand-600" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-slate-900">{c.value}</p>
            <p className="mt-1 text-xs text-slate-500">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">Pesanan Terbaru</h2>
            <Link to="/admin/bookings" className="text-xs font-bold text-brand-600 hover:underline">
              Kelola Semua →
            </Link>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Kode</th>
                  <th className="py-2 pr-3">Pelanggan</th>
                  <th className="py-2 pr-3">Periode</th>
                  <th className="py-2 pr-3">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(data?.recentBookings || []).map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 pr-3 font-mono text-xs font-bold">{b.booking_code}</td>
                    <td className="py-3 pr-3">{b.customer_name}</td>
                    <td className="py-3 pr-3 text-xs text-slate-500">
                      {formatDate(b.start_date)} – {formatDate(b.end_date)}
                    </td>
                    <td className="py-3 pr-3 font-semibold">{formatRupiah(b.total_amount)}</td>
                    <td className="py-3">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
                {(data?.recentBookings || []).length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-500">
                      Belum ada pesanan masuk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Ringkasan Status Sewa</h2>
          <div className="mt-4 space-y-2.5">
            {(data?.statusBreakdown || []).map((item) => (
              <div key={item.status} className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
                <StatusBadge status={item.status} />
                <span className="font-display text-sm font-extrabold text-slate-900">{item.total}</span>
              </div>
            ))}
            {(data?.statusBreakdown || []).length === 0 && (
              <p className="text-sm text-slate-500">Belum ada data aktivitas penyewaan.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
