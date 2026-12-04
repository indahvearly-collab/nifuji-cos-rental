import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Package,
  Ruler,
  AlertCircle,
  Star,
  ShoppingBag
} from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatRupiah, resolveAssetUrl } from '../utils/format';

export function CostumeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const [costume, setCostume] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const today = new Date().toISOString().slice(0, 10);
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('Transfer Bank');
  const [notes, setNotes] = useState('');

  const [availability, setAvailability] = useState(null);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await apiFetch(`/costumes/${id}`);
        setCostume(res.costume);
        setReviews(res.reviews || []);
        setSelectedImage(res.costume.primary_image || res.costume.images?.[0]?.image_url || '');
      } catch (err) {
        setError(err.message || 'Kostum tidak ditemukan.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  useEffect(() => {
    if (!costume || !startDate || !endDate || endDate < startDate) {
      setAvailability(null);
      return;
    }
    let cancelled = false;
    async function check() {
      setCheckingAvail(true);
      try {
        const res = await apiFetch(`/costumes/${id}/availability?startDate=${startDate}&endDate=${endDate}`);
        if (!cancelled) setAvailability(res);
      } catch {
        if (!cancelled) setAvailability(null);
      } finally {
        if (!cancelled) setCheckingAvail(false);
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, [id, costume, startDate, endDate]);

  const totalDays = useMemo(() => {
    if (!startDate || !endDate || endDate < startDate) return 0;
    const s = new Date(`${startDate}T00:00:00Z`);
    const e = new Date(`${endDate}T00:00:00Z`);
    return Math.floor((e - s) / 86400000) + 1;
  }, [startDate, endDate]);

  const estimatedTotal = useMemo(() => {
    if (!costume || totalDays < 1) return 0;
    return Number(costume.daily_price) * totalDays * Number(quantity || 1);
  }, [costume, totalDays, quantity]);

  async function handleBooking(e) {
    e.preventDefault();
    setBookingError('');
    setBookingMsg('');

    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/costumes/${id}` } } });
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          startDate,
          endDate,
          paymentMethod,
          notes,
          items: [{ costumeId: Number(id), quantity: Number(quantity) }]
        })
      });
      setBookingMsg(`Pesanan ${res.booking.booking_code} berhasil dibuat!`);
      setTimeout(() => navigate('/dashboard/bookings'), 1000);
    } catch (err) {
      setBookingError(err.message || 'Gagal membuat pemesanan.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (error || !costume) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-rose-500" />
        <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">{error || 'Kostum tidak ditemukan'}</h2>
        <Link to="/catalog" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Katalog
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[4/5] bg-slate-100">
              {selectedImage ? (
                <img
                  src={resolveAssetUrl(selectedImage)}
                  alt={costume.character_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">Tidak ada foto</div>
              )}
            </div>
          </div>
          {costume.images?.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {costume.images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setSelectedImage(img.image_url)}
                  className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${
                    selectedImage === img.image_url ? 'border-brand-600' : 'border-slate-200'
                  }`}
                >
                  <img src={resolveAssetUrl(img.image_url)} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details + Booking Box */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                {costume.category_name}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Total Stok: {costume.stock} unit
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {costume.series_title}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              {costume.character_name}
            </h1>

            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-extrabold text-brand-600">
                {formatRupiah(costume.daily_price)}
              </span>
              <span className="text-sm text-slate-500">/ hari sewa</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">{costume.description}</p>

            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Ruler className="h-4 w-4 text-brand-600" />
                  Ukuran Kostum
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">{costume.size_info}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Package className="h-4 w-4 text-brand-600" />
                  Isi Paket Sewa
                </div>
                <p className="mt-1.5 text-sm text-slate-800">{costume.package_contents}</p>
              </div>
            </div>

            {costume.rental_notes && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                <span className="font-bold">Catatan Produk: </span>
                {costume.rental_notes}
              </div>
            )}
          </div>

          {/* Booking Form */}
          <form onSubmit={handleBooking} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <Calendar className="h-5 w-5 text-brand-600" />
              Cek Ketersediaan & Pesan Kostum
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Tanggal Mulai Sewa</label>
                <input
                  type="date"
                  required
                  min={today}
                  value={startDate}
                  onChange={(e) => {
                    const val = e.target.value;
                    setStartDate(val);
                    if (endDate < val) setEndDate(val);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Tanggal Pengembalian</label>
                <input
                  type="date"
                  required
                  min={startDate || today}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Jumlah Unit</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={Math.max(1, availability?.availableStock ?? costume.stock)}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Availability Status Box */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
              {checkingAvail ? (
                <span className="text-slate-500">Memeriksa ketersediaan stok...</span>
              ) : availability ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                    {availability.availableStock >= quantity ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-rose-600" />
                    )}
                    Tersedia {availability.availableStock} dari {availability.totalStock} unit pada periode ini
                  </span>
                  <span className="text-xs text-slate-500">Durasi: {totalDays} hari</span>
                </div>
              ) : (
                <span className="text-rose-600">Pilih tanggal sewa yang valid untuk cek stok.</span>
              )}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Metode Pembayaran</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
                >
                  <option value="Transfer Bank">Transfer Bank (Manual)</option>
                  <option value="QRIS">QRIS (Manual)</option>
                  <option value="E-Wallet">E-Wallet (DANA / OVO / GoPay)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Catatan Tambahan (Opsional)</label>
                <input
                  type="text"
                  placeholder="Misal: dipakai untuk event hari Sabtu"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <div>
                <p className="text-xs text-slate-500">
                  Estimasi Total ({totalDays} hari × {quantity} unit × {formatRupiah(costume.daily_price)})
                </p>
                <p className="font-display text-2xl font-extrabold text-slate-900">
                  {formatRupiah(estimatedTotal)}
                </p>
              </div>

              {isAdmin ? (
                <span className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-600">
                  Login sebagai pelanggan untuk membuat pemesanan.
                </span>
              ) : (
                <button
                  type="submit"
                  disabled={submitting || !availability || availability.availableStock < quantity}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {!isAuthenticated
                    ? 'Masuk untuk Memesan'
                    : submitting
                      ? 'Memproses Pesanan...'
                      : 'Kirim Pemesanan'}
                </button>
              )}
            </div>

            {bookingError && (
              <div className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700">
                {bookingError}
              </div>
            )}
            {bookingMsg && (
              <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
                {bookingMsg}
              </div>
            )}
          </form>

          {/* Costume Reviews */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ulasan Penyewa ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">Belum ada ulasan untuk kostum ini.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">{rev.customer_name}</span>
                      <span className="text-xs text-slate-500">{formatDate(rev.created_at)}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
