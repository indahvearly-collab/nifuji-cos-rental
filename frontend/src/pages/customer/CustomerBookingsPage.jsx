import { useEffect, useState } from 'react';
import { Upload, CreditCard, Eye, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate, formatRupiah, resolveAssetUrl } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';

export function CustomerBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [instructions, setInstructions] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proofFile, setProofFile] = useState(null);
  const [method, setMethod] = useState('Transfer Bank');
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  async function loadBookings() {
    setLoading(true);
    try {
      const [bRes, iRes] = await Promise.all([
        apiFetch('/bookings/my'),
        apiFetch('/payments/instructions')
      ]);
      setBookings(bRes.bookings || []);
      setInstructions(iRes);
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function openDetail(id) {
    setFeedback({ type: '', text: '' });
    setProofFile(null);
    try {
      const res = await apiFetch(`/bookings/${id}`);
      setSelectedBooking(res.booking);
      if (res.booking?.payment?.method) {
        setMethod(res.booking.payment.method);
      }
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  }

  async function handleUploadProof(e) {
    e.preventDefault();
    if (!proofFile || !selectedBooking) return;
    setUploading(true);
    setFeedback({ type: '', text: '' });

    try {
      const fd = new FormData();
      fd.append('proof', proofFile);
      fd.append('method', method);
      const res = await apiFetch(`/payments/${selectedBooking.id}/proof`, {
        method: 'POST',
        body: fd
      });
      setFeedback({ type: 'success', text: res.message });
      setProofFile(null);
      await loadBookings();
      await openDetail(selectedBooking.id);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
    }
  }

  async function handleCancel(bookingId) {
    if (!window.confirm('Yakin ingin membatalkan pesanan ini?')) return;
    try {
      const res = await apiFetch(`/bookings/${bookingId}/cancel`, { method: 'PATCH' });
      setFeedback({ type: 'success', text: res.message });
      await loadBookings();
      if (selectedBooking?.id === bookingId) {
        await openDetail(bookingId);
      }
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-slate-900">Riwayat & Status Pesanan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Klik detail untuk melihat rincian biaya, instruksi transfer manual, dan mengunggah bukti pembayaran.
        </p>

        {loading ? (
          <div className="mt-4 h-40 animate-pulse rounded-xl bg-slate-100" />
        ) : bookings.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
            Belum ada riwayat pemesanan.
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900">{b.booking_code}</span>
                    <StatusBadge status={b.status} />
                    {b.payment && <StatusBadge status={b.payment.status} type="payment" />}
                  </div>
                  <p className="text-sm font-medium text-slate-800">
                    {b.items.map((it) => `${it.character_name} (×${it.quantity})`).join(', ')}
                  </p>
                  <p className="text-xs text-slate-500">
                    Periode: {formatDate(b.start_date)} s/d {formatDate(b.end_date)} ({b.total_days} hari)
                  </p>
                  {b.payment?.status === 'Ditolak' && b.payment?.rejection_reason && (
                    <p className="text-xs font-semibold text-rose-600">
                      Pembayaran ditolak: {b.payment.rejection_reason}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-lg font-extrabold text-slate-900">
                    {formatRupiah(b.total_amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => openDetail(b.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Detail & Bayar
                  </button>
                  {['Menunggu Konfirmasi', 'Menunggu Pembayaran'].includes(b.status) && (
                    <button
                      type="button"
                      onClick={() => handleCancel(b.id)}
                      className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      Batalkan
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail & Payment Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-brand-600">{selectedBooking.booking_code}</p>
                <h3 className="font-display text-xl font-bold text-slate-900">Detail Pesanan & Pembayaran</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={selectedBooking.status} />
                {selectedBooking.payment && <StatusBadge status={selectedBooking.payment.status} type="payment" />}
                <span className="text-xs text-slate-500">
                  {formatDate(selectedBooking.start_date)} – {formatDate(selectedBooking.end_date)} ({selectedBooking.total_days} hari)
                </span>
              </div>

              {/* Items breakdown */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Rincian Kostum</h4>
                <div className="mt-2 space-y-2">
                  {selectedBooking.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span>
                        <strong>{item.character_name}</strong> × {item.quantity} unit ({formatRupiah(item.price_per_day)}/hari)
                      </span>
                      <span className="font-semibold">{formatRupiah(item.subtotal)}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
                    <span>Total Tagihan</span>
                    <span className="text-brand-600">{formatRupiah(selectedBooking.total_amount)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Instructions & Proof Upload */}
              {!['Selesai', 'Dibatalkan'].includes(selectedBooking.status) && (
                <div className="rounded-2xl border border-slate-200 p-4">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <CreditCard className="h-4 w-4 text-brand-600" />
                    Instruksi Pembayaran Manual
                  </h4>
                  {instructions && (
                    <div className="mt-2 space-y-1.5 text-xs text-slate-600">
                      <p>{instructions.note}</p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {instructions.methods.map((m) => (
                          <div key={m.code} className="rounded-xl bg-slate-50 p-2.5">
                            <p className="font-bold text-slate-900">{m.label}</p>
                            <p className="font-mono text-slate-700">{m.accountNumber}</p>
                            <p className="text-[11px] text-slate-500">a/n {m.accountName}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedBooking.payment?.proof_url && (
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-slate-700">Bukti Pembayaran Terakhir:</p>
                      <img
                        src={resolveAssetUrl(selectedBooking.payment.proof_url)}
                        alt="Bukti Transfer"
                        className="mt-2 max-h-48 rounded-xl border border-slate-200 object-contain"
                      />
                    </div>
                  )}

                  {['Belum Dibayar', 'Ditolak', 'Menunggu Verifikasi'].includes(selectedBooking.payment?.status) && (
                    <form onSubmit={handleUploadProof} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">Metode Pembayaran</label>
                          <select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                          >
                            <option value="Transfer Bank">Transfer Bank</option>
                            <option value="QRIS">QRIS</option>
                            <option value="E-Wallet">E-Wallet</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">Unggah Bukti Transfer (JPG/PNG)</label>
                          <input
                            type="file"
                            required
                            accept="image/*"
                            onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                            className="mt-1 w-full text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:font-semibold file:text-brand-700"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={uploading || !proofFile}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-700 disabled:opacity-50"
                      >
                        <Upload className="h-4 w-4" />
                        {uploading ? 'Mengunggah...' : 'Kirim Bukti Pembayaran'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {feedback.text && (
                <div
                  className={`flex items-center gap-2 rounded-xl p-3 text-sm ${
                    feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {feedback.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                  {feedback.text}
                </div>
              )}

              {/* Status Logs */}
              {selectedBooking.statusLogs?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Riwayat Perubahan Status</h4>
                  <ul className="mt-2 space-y-2 border-l-2 border-slate-200 pl-4">
                    {selectedBooking.statusLogs.map((log) => (
                      <li key={log.id} className="text-xs">
                        <span className="font-bold text-slate-900">{log.to_status}</span>
                        <span className="text-slate-500"> — {log.note} ({formatDate(log.created_at)})</span>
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
