import { useEffect, useState } from 'react';
import { Check, X, Eye } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah, resolveAssetUrl } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';

export function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [previewUrl, setPreviewUrl] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  async function load() {
    try {
      const res = await apiFetch('/payments/admin/list');
      setPayments(res.payments || []);
    } catch {
      // handled
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function verify(paymentId, decision) {
    setMsg('');
    setErr('');
    let note = '';
    if (decision === 'reject') {
      note = window.prompt('Masukkan alasan penolakan bukti pembayaran:');
      if (!note?.trim()) return;
    }

    try {
      const res = await apiFetch(`/payments/admin/${paymentId}/verify`, {
        method: 'PATCH',
        body: JSON.stringify({ decision, note })
      });
      setMsg(res.message);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-display text-xl font-bold text-slate-900">Verifikasi Pembayaran Manual</h2>
        <p className="text-sm text-slate-500">
          Periksa bukti transfer pelanggan, setujui menjadi Lunas (otomatis mengonfirmasi pesanan), atau tolak dengan alasan.
        </p>
      </div>

      {msg && <div className="rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{msg}</div>}
      {err && <div className="rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700">{err}</div>}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Kode Pesanan</th>
                <th className="px-4 py-3">Pelanggan</th>
                <th className="px-4 py-3">Metode & Nominal</th>
                <th className="px-4 py-3">Bukti</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Verifikasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <p className="font-mono text-xs font-bold">{p.booking_code}</p>
                    <p className="text-xs text-slate-500">{formatDate(p.start_date)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{p.customer_name}</p>
                    <p className="text-xs text-slate-500">{p.customer_phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{formatRupiah(p.amount)}</p>
                    <p className="text-xs text-slate-500">{p.method}</p>
                  </td>
                  <td className="px-4 py-3">
                    {p.proof_url ? (
                      <button
                        type="button"
                        onClick={() => setPreviewUrl(resolveAssetUrl(p.proof_url))}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Lihat Bukti
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">Belum diunggah</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} type="payment" />
                    {p.rejection_reason && (
                      <p className="mt-1 text-[11px] text-rose-600">{p.rejection_reason}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {p.status !== 'Lunas' && p.proof_url && (
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => verify(p.id, 'approve')}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Setujui
                        </button>
                        <button
                          type="button"
                          onClick={() => verify(p.id, 'reject')}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                        >
                          <X className="h-3.5 w-3.5" />
                          Tolak
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    Belum ada data pembayaran.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {previewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setPreviewUrl('')}
        >
          <div className="max-w-xl rounded-2xl bg-white p-3" onClick={(e) => e.stopPropagation()}>
            <img src={previewUrl} alt="Bukti Pembayaran" className="max-h-[75vh] rounded-xl object-contain" />
            <button
              type="button"
              onClick={() => setPreviewUrl('')}
              className="mt-3 w-full rounded-xl bg-slate-900 py-2 text-sm font-bold text-white"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
