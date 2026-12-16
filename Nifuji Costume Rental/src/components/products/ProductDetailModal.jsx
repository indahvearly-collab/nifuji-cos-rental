import React, { useEffect } from 'react';
import { X, Instagram, Ruler, Tag, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { AvailabilityBadge, RentalDurationBadge } from './ProductCard';

export function ProductDetailModal({ product, onClose, onRent }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-navy/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-cloud-white border-2 border-baby-blue shadow-cloud overflow-hidden max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-sky-primary text-dark-navy flex items-center justify-center shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <div className="md:w-1/2 bg-baby-blue/40 relative min-h-[260px] md:min-h-full">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover object-top"
            fallbackLabel="Photo Coming Soon"
          />
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-dark-navy shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Right Details */}
        <div className="md:w-1/2 p-6 sm:p-7 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <AvailabilityBadge status={product.availability} />
              <RentalDurationBadge />
              <span className="px-2.5 py-1 rounded-full bg-soft-lavender text-dark-navy text-xs font-semibold">
                {product.subCategory}
              </span>
            </div>

            <p className="text-xs font-bold uppercase tracking-wider text-sky-deep flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {product.character} • {product.anime}
            </p>

            <h2
              id="product-detail-title"
              className="mt-1.5 text-2xl font-display font-bold text-dark-navy leading-tight"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-baby-blue">
                <Tag className="w-4 h-4 text-sky-deep" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-dark-navy/60 font-bold">
                    Harga Sewa
                  </p>
                  <p className="text-sm font-bold text-sky-deep">{product.priceFormatted}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-baby-blue">
                <Ruler className="w-4 h-4 text-sky-deep" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-dark-navy/60 font-bold">
                    Ukuran / Size
                  </p>
                  <p className="text-sm font-bold text-dark-navy">{product.size}</p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-navy/70 mb-1.5">
                Deskripsi & Kelengkapan
              </h4>
              <p className="text-sm text-dark-navy/80 leading-relaxed">{product.description}</p>
              {product.includes && product.includes.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {product.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-dark-navy/85 font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-deep shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 p-3 rounded-2xl bg-baby-blue/50 text-xs text-dark-navy/80 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
              <span>
                Ketersediaan tanggal sewa dikonfirmasi ke admin via Instagram DM. Hanya melayani area{' '}
                <strong>Pulau Bangka</strong>.
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-baby-blue flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRent(product);
              }}
              className="btn-primary-sky flex-1 text-sm"
            >
              <Instagram className="w-4 h-4" />
              <span>Rent Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
