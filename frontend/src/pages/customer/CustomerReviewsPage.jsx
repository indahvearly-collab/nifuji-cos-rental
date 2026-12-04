import { useEffect, useState } from 'react';
import { Star, Send } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate } from '../../utils/format';

export function CustomerReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [eligibleItems, setEligibleItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const res = await apiFetch('/reviews/my');
      setReviews(res.reviews || []);
      setEligibleItems(res.eligibleItems || []);
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e, item) {
    e.preventDefault();
    const key = `${item.booking_id}-${item.costume_id}`;
    const draft = drafts[key] || { rating: 5, comment: '' };
    setMessage('');
    setError('');

    try {
      const res = await apiFetch('/reviews', {
        method: 'POST',
        body: JSON.stringify({
          bookingId: item.booking_id,
          costumeId: item.costume_id,
          rating: Number(draft.rating || 5),
          comment: draft.comment
        })
      });
      setMessage(res.message);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      {message && <div className="rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{message}</div>}
      {error && <div className="rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700">{error}</div>}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-slate-900">Beri Ulasan Pesanan Selesai</h2>
        <p className="mt-1 text-sm text-slate-500">
          Ulasan hanya dapat dikirim untuk pesanan yang telah berstatus Selesai.
        </p>

        {loading ? (
          <div className="mt-4 h-28 animate-pulse rounded-xl bg-slate-100" />
        ) : eligibleItems.length === 0 ? (
          <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
            Tidak ada pesanan selesai yang menunggu ulasan Anda.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {eligibleItems.map((item) => {
              const key = `${item.booking_id}-${item.costume_id}`;
              const draft = drafts[key] || { rating: 5, comment: '' };
              return (
                <form
                  key={key}
                  onSubmit={(e) => handleSubmit(e, item)}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-600">{item.booking_code}</span>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {item.character_name} — {item.series_title}
                      </h3>
                    </div>
                    <select
                      value={draft.rating}
                      onChange={(e) =>
                        setDrafts({ ...drafts, [key]: { ...draft, rating: Number(e.target.value) } })
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r}>
                          ★ {r} Bintang
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    required
                    rows={3}
                    placeholder="Bagikan pengalaman Anda mengenai kualitas kostum, wig, dan layanan..."
                    value={draft.comment}
                    onChange={(e) =>
                      setDrafts({ ...drafts, [key]: { ...draft, comment: e.target.value } })
                    }
                    className="mt-3 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-brand-500 focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Kirim Ulasan
                  </button>
                </form>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-slate-900">Riwayat Ulasan Saya</h2>
        {reviews.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">Anda belum mengirim ulasan apa pun.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-slate-900">
                      {rev.character_name} ({rev.series_title})
                    </span>
                    <span className="ml-2 font-mono text-xs text-slate-500">{rev.booking_code}</span>
                  </div>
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
  );
}
