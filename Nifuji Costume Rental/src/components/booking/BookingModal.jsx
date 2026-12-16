import React, { useState, useEffect } from 'react';
import {
  X,
  Instagram,
  Copy,
  Check,
  MapPin,
  ExternalLink,
  ClipboardList,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { ImageWithFallback } from '../common/ImageWithFallback';

export function BookingModal({ isOpen, onClose, product = null }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [isOpen, product]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const dmTemplate = product
    ? `Halo admin ${siteConfig.instagramUsername}! Saya ingin menyewa produk berikut:\n• Produk: ${product.name}\n• Karakter: ${product.character} (${product.anime})\n• Harga Sewa: ${product.priceFormatted}\n• Ukuran: ${product.size}\n\nDomisili saya di Pulau Bangka. Boleh minta formulir pemesanannya kak?`
    : `Halo admin ${siteConfig.instagramUsername}! Saya tertarik untuk menyewa kostum/wig/aksesori cosplay di Nifuji Costume Rental (area Pulau Bangka). Boleh info katalog yang tersedia dan formulir pemesanannya kak?`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(dmTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-navy/45 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-cloud-white border-2 border-baby-blue shadow-cloud p-6 sm:p-7 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela pemesanan"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-baby-blue/60 hover:bg-sky-primary text-dark-navy flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-deep mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Pemesanan via Instagram DM</span>
        </div>
        <h3 id="booking-modal-title" className="text-2xl font-display font-bold text-dark-navy pr-8">
          {product ? 'Sewa Produk Pilihanmu' : 'Mulai Pemesanan di Nifuji'}
        </h3>
        <p className="mt-1.5 text-sm text-dark-navy/75">
          Website berfungsi sebagai katalog online. Pemesanan diproses ramah oleh admin melalui{' '}
          <strong className="text-dark-navy">{siteConfig.instagramUsername}</strong> lalu konfirmasi via WhatsApp.
        </p>

        {/* Selected Product Summary */}
        {product && (
          <div className="mt-4 p-4 rounded-2xl bg-white border border-baby-blue flex items-center gap-4 shadow-sm">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              wrapperClassName="w-16 h-16 rounded-xl shrink-0"
              className="w-full h-full object-cover"
              fallbackLabel="Soon"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-sky-deep truncate">
                {product.character} • {product.anime}
              </p>
              <p className="font-display font-bold text-dark-navy truncate">{product.name}</p>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-dark-navy/80">
                <span className="font-bold text-sky-deep">{product.priceFormatted}</span>
                <span>•</span>
                <span>Size: {product.size}</span>
              </div>
            </div>
          </div>
        )}

        {/* Copyable DM Template */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wide text-dark-navy/70">
              Template Pesan DM (Opsional, siap tempel)
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-deep hover:text-dark-navy transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Pesan</span>
                </>
              )}
            </button>
          </div>
          <div className="p-3.5 rounded-2xl bg-baby-blue/45 border border-sky-primary/60 text-xs text-dark-navy/85 whitespace-pre-line leading-relaxed">
            {dmTemplate}
          </div>
        </div>

        {/* Mini Business Flow */}
        <div className="mt-5 p-4 rounded-2xl bg-soft-lavender/70 border border-soft-lavender">
          <p className="text-xs font-bold uppercase tracking-wider text-dark-navy mb-2.5">
            Alur Pemesanan Nifuji:
          </p>
          <ol className="space-y-2 text-xs text-dark-navy/85">
            <li className="flex items-start gap-2">
              <Instagram className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
              <span>
                <strong>DM Instagram:</strong> Hubungi {siteConfig.instagramUsername} & sebutkan item pilihanmu.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ClipboardList className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
              <span>
                <strong>Isi Formulir:</strong> Admin akan mengirimkan link formulir pemesanan di DM.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
              <span>
                <strong>Konfirmasi WhatsApp & Share Location:</strong> Admin menghubungi via WhatsApp untuk detail & titik ambil kostum.
              </span>
            </li>
          </ol>
        </div>

        {/* Bangka Island Only Notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-baby-blue/50 px-3.5 py-2.5 text-xs text-dark-navy/85">
          <MapPin className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
          <span>
            <strong>Khusus Area Pulau Bangka:</strong> Layanan penyewaan berlokasi di Pangkalpinang dan belum melayani luar pulau.
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-sky flex-1 text-center"
          >
            <Instagram className="w-4 h-4" />
            <span>DM {siteConfig.instagramUsername}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
          <button type="button" onClick={onClose} className="btn-secondary-sky sm:w-auto">
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}
