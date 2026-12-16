import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Heart,
  Target,
  CheckCircle2,
  MapPin,
  Instagram,
  ArrowRight,
  Cloud,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BangkaMapIllustration } from '../components/common/CloudDecorations';
import { HERO_SHOWCASE_IMAGES } from '../data/products';
import { ImageWithFallback } from '../components/common/ImageWithFallback';

const missionItems = [
  'Menyediakan pilihan kostum cosplay yang beragam.',
  'Memberikan pengalaman penyewaan yang mudah dan nyaman.',
  'Membantu komunitas cosplay dan anime lovers di Bangka.',
  'Menjaga kualitas dan kelengkapan perlengkapan cosplay.',
];

const eightStepFlow = [
  { step: 'Step 1', text: 'Customer mengunjungi website Nifuji dan memilih produk.' },
  { step: 'Step 2', text: 'Customer klik tombol Rent Now atau Rent This Product.' },
  { step: 'Step 3', text: 'Customer diarahkan ke Instagram DM @nifujicos_rental.' },
  { step: 'Step 4', text: 'Admin membalas DM dan mengirimkan link formulir rental.' },
  { step: 'Step 5', text: 'Customer mengisi formulir yang diberikan admin.' },
  { step: 'Step 6', text: 'Admin menghubungi customer melalui WhatsApp untuk konfirmasi detail penyewaan.' },
  { step: 'Step 7', text: 'Admin mengirimkan Share Location atau titik lokasi pengambilan kostum melalui WhatsApp.' },
  { step: 'Step 8', text: 'Customer mengambil kostum sesuai lokasi dan waktu yang telah disepakati.' },
];

export function AboutPage({ onRentNow }) {
  return (
    <div className="bg-cloud-white pb-20">
      {/* Hero Banner */}
      <section className="bg-sky-gradient pt-12 pb-16 border-b border-sky-primary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/85 text-sky-deep text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Cloud className="w-3.5 h-3.5" />
            <span>Our Story</span>
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-dark-navy max-w-3xl mx-auto leading-tight">
            About Nifuji Costume Rental
          </h1>
          <p className="mt-4 text-sm sm:text-base text-dark-navy/80 max-w-2xl mx-auto leading-relaxed">
            Mengenal lebih dekat tempat penyewaan kostum cosplay anime pilihan komunitas di Pangkalpinang, Bangka Belitung.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        {/* A. About Nifuji Storytelling */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-deep">
              <Sparkles className="w-4 h-4" />
              <span>Tentang Nifuji</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark-navy">
              Wujudkan Karakter Favoritmu Bersama Nifuji
            </h2>
            <p className="text-base text-dark-navy/85 leading-relaxed">
              Nifuji Costume Rental hadir sebagai tempat penyewaan perlengkapan cosplay bagi para
              pecinta anime dan budaya Jepang, khususnya di wilayah Bangka Belitung. Kami
              menyediakan berbagai pilihan kostum cosplay, wig, dan aksesori untuk membantu
              pelanggan tampil menjadi karakter favorit mereka.
            </p>
            <p className="text-sm text-dark-navy/75 leading-relaxed">
              Kami percaya bahwa setiap cosplayer—baik pemula yang baru pertama kali mengikuti event
              maupun yang sudah rutin tampil—berhak mendapatkan perlengkapan cosplay yang rapi,
              nyaman, dan mudah diakses di Pulau Bangka.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary-sky text-sm">
                <span>Jelajahi Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => onRentNow(null)}
                className="btn-secondary-sky text-sm"
              >
                <Instagram className="w-4 h-4 text-sky-deep" />
                <span>DM {siteConfig.instagramUsername}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white p-2.5 shadow-cloud border border-baby-blue">
                <ImageWithFallback
                  src={HERO_SHOWCASE_IMAGES.secondary}
                  alt="Kostum Cosplay Nifuji"
                  wrapperClassName="aspect-[4/5] rounded-2xl"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl bg-white p-2.5 shadow-cloud border border-baby-blue mt-8">
                <ImageWithFallback
                  src={HERO_SHOWCASE_IMAGES.completeSet}
                  alt="Paket Lengkap Cosplay Nifuji"
                  wrapperClassName="aspect-[4/5] rounded-2xl"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* B. Our Vision & C. Our Mission */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Vision */}
          <div className="md:col-span-5 rounded-3xl bg-gradient-to-br from-baby-blue/80 to-soft-lavender p-7 sm:p-8 border border-sky-primary/60 shadow-soft-blue flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-sky-deep shadow-sm mb-5">
                <Heart className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-deep">
                Our Vision
              </span>
              <h2 className="mt-1 font-display font-bold text-2xl text-dark-navy">Visi Kami</h2>
              <p className="mt-4 text-base text-dark-navy/85 leading-relaxed font-medium">
                “Menjadi penyedia layanan rental cosplay yang dikenal karena koleksi yang beragam,
                pelayanan ramah, dan kemudahan proses penyewaan.”
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/70 text-xs font-semibold text-dark-navy/70">
              Soft Sky Blue Aesthetic • Friendly Local Service
            </div>
          </div>

          {/* Mission */}
          <div className="md:col-span-7 rounded-3xl bg-white p-7 sm:p-8 border border-baby-blue shadow-soft-blue">
            <div className="w-12 h-12 rounded-2xl bg-baby-blue flex items-center justify-center text-sky-deep mb-5">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-deep">
              Our Mission
            </span>
            <h2 className="mt-1 font-display font-bold text-2xl text-dark-navy">Misi Kami</h2>
            <ul className="mt-5 space-y-3.5">
              {missionItems.map((mission) => (
                <li
                  key={mission}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-cloud-white border border-baby-blue/70"
                >
                  <CheckCircle2 className="w-5 h-5 text-sky-deep shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-dark-navy/85 font-medium">
                    {mission}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visual Step-by-Step Booking Flow (8 Steps) */}
        <section className="rounded-3xl bg-white border border-baby-blue p-7 sm:p-10 shadow-soft-blue">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-baby-blue text-sky-deep text-xs font-bold uppercase tracking-wider mb-3">
              Alur Pemesanan Resmi
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark-navy">
              Proses Rental dari Website ke Instagram & WhatsApp
            </h2>
            <p className="mt-2 text-sm text-dark-navy/75">
              Kami menjaga transaksi tetap personal dan jelas melalui komunikasi langsung dengan admin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {eightStepFlow.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-2xl bg-cloud-soft border border-baby-blue/80 flex flex-col gap-2"
              >
                <span className="inline-block self-start px-3 py-1 rounded-full bg-sky-primary/45 text-dark-navy text-xs font-bold">
                  {item.step}
                </span>
                <p className="text-xs sm:text-sm text-dark-navy/85 leading-relaxed font-medium">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* D. Our Location */}
        <section className="rounded-4xl bg-gradient-to-r from-baby-blue/80 via-cloud-white to-soft-lavender border-2 border-sky-primary/70 p-7 sm:p-10 shadow-cloud">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-sky-deep text-xs font-bold uppercase tracking-wider shadow-sm">
                <MapPin className="w-4 h-4" />
                <span>Our Location</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark-navy">
                {siteConfig.businessLocation}
              </h2>
              <p className="text-sm sm:text-base text-dark-navy/85 leading-relaxed">
                Nifuji Costume Rental beroperasi di <strong>Pangkalpinang, Bangka Belitung</strong>.
                Untuk saat ini, layanan penyewaan hanya mencakup wilayah <strong>Pulau Bangka</strong> dan belum melayani pengiriman atau penyewaan ke luar pulau.
              </p>
              <p className="text-xs text-dark-navy/75">
                Titik pengambilan (Share Location) dikirimkan oleh admin melalui WhatsApp setelah formulir pemesanan dikonfirmasi.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <BangkaMapIllustration className="w-full max-w-[260px]" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
