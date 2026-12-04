import { useEffect, useState } from 'react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah } from '../../utils/format';

export function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/admin/customers')
      .then((res) => setCustomers(res.customers || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="font-display text-xl font-bold text-slate-900">Data Pelanggan</h2>
      <p className="mt-1 text-sm text-slate-500">Daftar pelanggan terdaftar dan ringkasan transaksi sewa.</p>

      {loading ? (
        <div className="mt-4 h-36 animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Email & Telepon</th>
                <th className="px-4 py-3">Alamat</th>
                <th className="px-4 py-3">Total Pesanan</th>
                <th className="px-4 py-3">Total Lunas</th>
                <th className="px-4 py-3">Bergabung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-bold text-slate-900">{c.name}</td>
                  <td className="px-4 py-3 text-xs">
                    <p>{c.email}</p>
                    <p className="text-slate-500">{c.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{c.address || '-'}</td>
                  <td className="px-4 py-3 font-semibold">{c.total_bookings}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">{formatRupiah(c.total_spent)}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{formatDate(c.created_at)}</td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Belum ada pelanggan terdaftar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
