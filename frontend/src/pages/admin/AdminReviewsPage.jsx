import { useEffect, useState } from 'react';
import { Eye, EyeOff, Star } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatDate } from '../../utils/format';

export function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [msg, setMsg] = useState('');

  async function load() {
    try {
      const res = await apiFetch('/reviews/admin/list');
      setReviews(res.reviews || []);
    } catch {
      // handled
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleModeration(rev) {
    const next = rev.moderation_status === 'approved' ? 'hidden' : 'approved';
    const res = await apiFetch(`/reviews/admin/${rev.id}/moderation`, {
      method: 'PATCH',
      body: JSON.stringify({ status: next })
    });
    setMsg(res.message);
    await load();
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-slate-900">Moderasi Ulasan Pelanggan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Tampilkan atau sembunyikan ulasan pelanggan yang tidak sesuai kebijakan studio.
        </p>
      </div>

      {msg && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</div>}

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-900">{rev.customer_name}</span>
                <span className="font-mono text-xs text-slate-500">{rev.booking_code}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    rev.moderation_status === 'approved'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {rev.moderation_status === 'approved' ? 'Ditampilkan' : 'Disembunyikan'}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-brand-600">
                {rev.character_name} ({rev.series_title}) • {formatDate(rev.created_at)}
              </p>
              <div className="mt-1.5 flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-slate-700">{rev.comment}</p>
            </div>

            <button
              type="button"
              onClick={() => toggleModeration(rev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              {rev.moderation_status === 'approved' ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  Sembunyikan
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  Tampilkan
                </>
              )}
            </button>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            Belum ada ulasan dari pelanggan.
          </div>
        )}
      </div>
    </div>
  );
}
