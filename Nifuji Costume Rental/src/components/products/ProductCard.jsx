import React from 'react';
import { Eye, Sparkles, Tag, Clock, Instagram } from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';

export function AvailabilityBadge({ status }) {
  const isAvailable = status === 'Available';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
        isAvailable
          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          : 'bg-amber-100 text-amber-800 border border-amber-200'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isAvailable ? 'bg-emerald-500' : 'bg-amber-500'
        }`}
      />
      {isAvailable ? 'Available' : 'Confirm Admin'}
    </span>
  );
}

export function RentalDurationBadge({ label = 'Rental 3 Days' }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-soft-lavender border border-sky-primary/60 text-[11px] font-bold text-dark-navy">
      <Clock className="w-3 h-3 text-sky-deep" />
      <span>{label}</span>
    </span>
  );
}

export function ProductCard({ product, onViewDetails, onRent }) {
  return (
    <article className="card-soft overflow-hidden flex flex-col group">
      {/* Image */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer bg-baby-blue/40"
        onClick={() => onViewDetails(product)}
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          fallbackLabel="Photo Coming Soon"
        />

        {/* Category pill */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-dark-navy shadow-sm border border-baby-blue">
          {product.category}
        </span>

        {/* Availability pill */}
        <div className="absolute top-3 right-3">
          <AvailabilityBadge status={product.availability} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="text-xs font-semibold text-sky-deep flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{product.anime}</span>
          </div>
          <RentalDurationBadge />
        </div>

        <h3
          onClick={() => onViewDetails(product)}
          className="font-display font-bold text-lg text-dark-navy leading-snug cursor-pointer hover:text-sky-deep transition-colors line-clamp-2"
        >
          {product.name}
        </h3>

        <p className="mt-2 text-xs text-dark-navy/70 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-4 pt-3 border-t border-baby-blue/70 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-dark-navy/55">
              Harga & Durasi Sewa
            </p>
            <p className="inline-flex items-center gap-1.5 font-bold text-base text-sky-deep mt-0.5">
              <Tag className="w-3.5 h-3.5 shrink-0" />
              <span>{product.priceFormatted}</span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-baby-blue/65 hover:bg-baby-blue text-dark-navy font-semibold text-xs py-2.5 px-3 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>
          <button
            type="button"
            onClick={() => onRent(product)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-sky-accent hover:bg-sky-deep text-white font-semibold text-xs py-2.5 px-3 shadow-sm transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Rent Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
