import { Link } from 'react-router-dom';
import { Tag, Ruler, PackageCheck } from 'lucide-react';
import { formatRupiah, resolveAssetUrl } from '../utils/format';

export function CostumeCard({ costume }) {
  const imageUrl = resolveAssetUrl(costume.primary_image);
  const effectiveStock = costume.available_stock !== undefined ? costume.available_stock : costume.stock;

  return (
    <Link
      to={`/costumes/${costume.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={costume.character_name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Foto belum tersedia
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            <Tag className="h-3 w-3" />
            {costume.category_name}
          </span>
          {costume.is_featured && (
            <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
              Unggulan
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur ${
              effectiveStock > 0
                ? 'bg-emerald-500/90 text-white'
                : 'bg-rose-600/90 text-white'
            }`}
          >
            <PackageCheck className="h-3 w-3" />
            {effectiveStock > 0 ? `Stok ${effectiveStock}` : 'Penuh'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {costume.series_title}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-brand-600">
          {costume.character_name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <Ruler className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{costume.size_info}</span>
        </div>

        <div className="mt-auto flex items-baseline justify-between border-t border-slate-100 pt-3">
          <div>
            <span className="text-base font-extrabold text-slate-900">
              {formatRupiah(costume.daily_price)}
            </span>
            <span className="text-xs text-slate-500"> / hari</span>
          </div>
          <span className="text-xs font-semibold text-brand-600 group-hover:underline">
            Detail →
          </span>
        </div>
      </div>
    </Link>
  );
}
