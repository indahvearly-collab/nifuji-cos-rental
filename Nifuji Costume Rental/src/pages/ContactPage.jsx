import React, { useState } from 'react';
import {
  Instagram,
  MessageCircle,
  MapPin,
  Clock,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';

const faqItems = [
  {
    q: 'Bagaimana cara menyewa kostum?',
    a: 'Pilih produk di website, kemudian hubungi admin melalui Instagram DM. Admin akan memberikan formulir pemesanan untuk diisi.',
  },
  {
    q: 'Apakah bisa menyewa melalui website?',
    a: 'Website berfungsi sebagai katalog produk. Pemesanan dilakukan melalui Instagram DM dan dilanjutkan dengan konfirmasi WhatsApp.',
  },
  {
    q: 'Apakah Nifuji melayani penyewaan luar Pulau Bangka?',
    a: 'Untuk saat ini, penyewaan hanya melayani area Pulau Bangka dan belum tersedia untuk luar pulau.',
  },
  {
    q: 'Bagaimana cara mengetahui lokasi pengambilan kostum?',
    a: 'Setelah formulir diisi dan pesanan dikonfirmasi, admin akan mengirimkan Share Location melalui WhatsApp.',
  },
  {
    q: 'Apakah semua kostum selalu tersedia?',
    a: 'Ketersediaan produk perlu dikonfirmasi kepada admin melalui Instagram.',
  },
];

export function ContactPage({ onRentNow }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const waUrl = getWhatsAppUrl();

  return (
    <div className="bg-cloud-white pb-20">
      {/* Header */}
      <section className="bg-sky-gradient pt-12 pb-16 border-b border-sky-primary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/85 text-sky-deep text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Contact & FAQ</span>
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-dark-navy">
            Hubungi Nifuji Costume Rental
          </h1>
          <p className="mt-4 text-sm sm:text-base text-dark-navy/80 max-w-2xl mx-auto">
            Ada pertanyaan tentang ukuran kostum, ketersediaan tanggal, atau cara sewa di Pulau Bangka? Hubungi admin kami melalui Instagram!
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-14">
        {/* Contact Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Instagram Card */}
          <div className="card-soft p-6 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-baby-blue flex items-center justify-center text-sky-deep mb-4">
                <Instagram className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                Jalur Pemesanan Utama
              </span>
              <h2 className="mt-1 font-display font-bold text-xl text-dark-navy">Instagram</h2>
              <p className="mt-1 text-sm font-semibold text-dark-navy/85">
                {siteConfig.instagramUsername}
              </p>
              <p className="mt-2 text-xs text-dark-navy/70 leading-relaxed">
                Kirim DM untuk cek stok, minta formulir rental, dan konsultasi kostum.
              </p>
            </div>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-sky mt-5 text-xs py-2.5 w-full"
            >
              <Instagram className="w-4 h-4" />
              <span>DM Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* WhatsApp Card */}
          <div className="card-soft p-6 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-baby-blue flex items-center justify-center text-sky-deep mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                Konfirmasi & Share Location
              </span>
              <h2 className="mt-1 font-display font-bold text-xl text-dark-navy">WhatsApp</h2>
              <p className="mt-1 text-xs font-semibold text-dark-navy/85">
                {siteConfig.whatsappNumber ? `+${siteConfig.whatsappNumber}` : siteConfig.whatsappDisplay}
              </p>
              <p className="mt-2 text-xs text-dark-navy/70 leading-relaxed">
                {siteConfig.whatsappNote}
              </p>
            </div>

            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-sky mt-5 text-xs py-2.5 w-full"
              >
                <MessageCircle className="w-4 h-4 text-sky-deep" />
                <span>Chat WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onRentNow(null)}
                className="btn-secondary-sky mt-5 text-xs py-2.5 w-full"
              >
                <MessageCircle className="w-4 h-4 text-sky-deep" />
                <span>Mulai via Instagram DM</span>
              </button>
            )}
          </div>

          {/* Location Card */}
          <div className="card-soft p-6 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-baby-blue flex items-center justify-center text-sky-deep mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                Lokasi & Area Layanan
              </span>
              <h2 className="mt-1 font-display font-bold text-xl text-dark-navy">Location</h2>
              <p className="mt-1 text-sm font-semibold text-dark-navy/85">
                {siteConfig.businessLocation}
              </p>
              <p className="mt-2 text-xs text-dark-navy/70 leading-relaxed">
                Titik pengambilan (Share Location) diberikan oleh admin via WhatsApp setelah pemesanan dikonfirmasi.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-baby-blue/55 text-xs font-bold text-dark-navy">
              <ShieldAlert className="w-4 h-4 text-sky-deep shrink-0" />
              <span>Pulau Bangka Only</span>
            </div>
          </div>

          {/* Business Hours Placeholder */}
          <div className="card-soft p-6 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-soft-lavender flex items-center justify-center text-dark-navy mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                Jam Layanan
              </span>
              <h2 className="mt-1 font-display font-bold text-xl text-dark-navy">
                Business Hours
              </h2>
              <p className="mt-2 text-xs text-dark-navy/75 leading-relaxed">
                {siteConfig.businessHoursPlaceholder}
              </p>
            </div>
            <div className="mt-5 px-3.5 py-2 rounded-2xl bg-soft-lavender/75 text-xs font-semibold text-dark-navy/80">
              Respon ramah setiap pemesanan masuk ✨
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-baby-blue text-sky-deep text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark-navy">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-3xl bg-white border border-baby-blue shadow-soft-blue overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 py-4 text-left flex items-center justify-between gap-4 hover:bg-baby-blue/25 transition-colors"
                  >
                    <span className="font-display font-bold text-base text-dark-navy">
                      {idx + 1}. {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-sky-deep shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-dark-navy/80 leading-relaxed border-t border-baby-blue/40">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
