import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Instagram,
  MapPin,
  Shirt,
  PackageCheck,
  HeartHandshake,
  MessageCircleHeart,
  Compass,
  Search,
  ClipboardList,
  MessageCircle,
  MapPinned,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { HERO_SHOWCASE_IMAGES, PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import {
  CloudShape,
  SparkleIcon,
  BangkaMapIllustration,
} from '../components/common/CloudDecorations';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { ProductCard } from '../components/products/ProductCard';

const whyChooseItems = [
  {
    icon: Shirt,
    title: 'Various Anime Collections',
    description: 'Pilihan kostum karakter anime, game, dan idol yang beragam dan terus bertambah.',
  },
  {
    icon: PackageCheck,
    title: 'Complete Cosplay Essentials',
    description: 'Tersedia mulai dari kostum, wig styled, hingga aksesori & properti pendukung.',
  },
  {
    icon: CheckCircle2,
    title: 'Easy Rental Process',
    description: 'Alur sewa praktis tanpa ribet—pilih di katalog web, pesan lewat DM Instagram.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Admin Service',
    description: 'Admin ramah dan siap membantu rekomendasi ukuran serta pengecekan jadwal sewa.',
  },
  {
    icon: Compass,
    title: 'Local Rental in Bangka Island',
    description: 'Berbasis di Pangkalpinang sehingga lebih cepat dan mudah untuk cosplayer Pulau Bangka.',
  },
];

const stepIcons = [Search, Instagram, ClipboardList, MessageCircle, MapPinned];

export function HomePage({ onRentNow, onViewDetails }) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="overflow-x-hidden">
      {/* A. HERO SECTION */}
      <section className="relative bg-sky-gradient pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        {/* Cute floating clouds */}
        <CloudShape className="w-36 h-20 text-white/70 absolute top-8 -left-8 animate-float-slow pointer-events-none" />
        <CloudShape className="w-44 h-24 text-white/60 absolute bottom-8 right-6 animate-float-gentle pointer-events-none" />
        <CloudShape className="w-28 h-16 text-white/50 hidden lg:block absolute top-16 right-1/3 animate-float-slow pointer-events-none" />
        <SparkleIcon className="w-6 h-6 text-white/90 absolute top-24 left-1/3 animate-pulse pointer-events-none" />
        <SparkleIcon className="w-5 h-5 text-sky-deep/50 absolute bottom-20 left-16 animate-pulse pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-sky-primary text-xs font-bold text-dark-navy shadow-sm mb-5">
                <MapPin className="w-3.5 h-3.5 text-sky-deep" />
                <span>Pangkalpinang • Khusus Area Pulau Bangka</span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.35rem] text-dark-navy leading-[1.12] tracking-tight">
                Your Favorite Character,{' '}
                <span className="text-sky-deep">Your Cosplay Story!</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-dark-navy/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover your favorite anime cosplay costumes, wigs, and accessories with{' '}
                <strong className="text-dark-navy">{siteConfig.brandName}</strong>. Make your
                cosplay dreams come true!
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link to="/products" className="btn-primary-sky w-full sm:w-auto px-7 py-3.5 text-sm">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onRentNow(null)}
                  className="btn-secondary-sky w-full sm:w-auto px-7 py-3.5 text-sm"
                >
                  <Instagram className="w-4 h-4 text-sky-deep" />
                  <span>Rent Now</span>
                </button>
              </div>

              {/* Quick Trust Pills */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-dark-navy/75">
                <span className="px-3.5 py-1.5 rounded-full bg-white/75 border border-white">
                  ✨ Costume, Wig & Accessories
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/75 border border-white">
                  💬 Order via {siteConfig.instagramUsername}
                </span>
              </div>
            </div>

            {/* Hero Kawaii Collage Visual */}
            <div className="lg:col-span-6">
              <div className="relative max-w-lg mx-auto">
                <div className="grid grid-cols-12 gap-3.5 items-center">
                  {/* Left large card */}
                  <div className="col-span-7 space-y-3.5">
                    <div className="rounded-3xl bg-white p-2.5 shadow-cloud border-2 border-white rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
                      <ImageWithFallback
                        src={HERO_SHOWCASE_IMAGES.main}
                        alt="Koleksi Kostum Anime Cosplay Nifuji"
                        wrapperClassName="aspect-[4/4] rounded-2xl"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl bg-white/90 backdrop-blur-sm p-3 shadow-soft-blue border border-baby-blue flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-baby-blue flex items-center justify-center shrink-0">
                        <MessageCircleHeart className="w-5 h-5 text-sky-deep" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-dark-navy">Pemesanan Mudah</p>
                        <p className="text-[11px] text-dark-navy/70">
                          DM {siteConfig.instagramUsername} → WhatsApp
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right stacked cards */}
                  <div className="col-span-5 space-y-3.5 pt-6">
                    <div className="rounded-3xl bg-white p-2 shadow-cloud border-2 border-white rotate-[2deg] hover:rotate-0 transition-transform duration-300">
                      <ImageWithFallback
                        src={HERO_SHOWCASE_IMAGES.wig}
                        alt="Koleksi Wig Cosplay Nifuji"
                        wrapperClassName="aspect-square rounded-2xl"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-3xl bg-white p-2 shadow-cloud border-2 border-white rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
                      <ImageWithFallback
                        src={HERO_SHOWCASE_IMAGES.accessories}
                        alt="Koleksi Aksesori Cosplay Nifuji"
                        wrapperClassName="aspect-[4/3] rounded-2xl"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cloud Wave Divider */}
        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14"
            preserveAspectRatio="none"
          >
            <path
              d="M0 36C120 12 240 12 360 36C480 60 600 60 720 36C840 12 960 12 1080 36C1200 60 1320 60 1440 36V70H0V36Z"
              fill="#F8FCFF"
            />
          </svg>
        </div>
      </section>

      {/* B. CATEGORY SECTION */}
      <section className="py-16 sm:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-baby-blue text-sky-deep text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cosplay Categories</span>
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
              Pilih Kategori Perlengkapan Cosplay
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-navy/75">
              Temukan kostum anime, wig tertata rapi, aksesori karakter, hingga paket lengkap siap pakai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_CATEGORIES.map((cat) => (
              <div key={cat.id} className="card-soft p-4 flex flex-col">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-baby-blue/40 mb-4">
                  <ImageWithFallback
                    src={cat.image}
                    alt={cat.title}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    fallbackLabel={cat.title}
                  />
                  <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white/90 text-[11px] font-bold text-sky-deep shadow-sm">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-dark-navy">{cat.title}</h3>
                <p className="mt-1.5 text-xs text-dark-navy/75 leading-relaxed flex-1">
                  {cat.description}
                </p>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.id)}`}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 w-full rounded-full bg-baby-blue/70 hover:bg-sky-accent hover:text-white text-dark-navy font-semibold text-xs py-2.5 transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. FEATURED PRODUCTS */}
      <section className="py-16 sm:py-20 bg-cloud-soft border-y border-baby-blue/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-baby-blue text-sky-deep text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Collection</span>
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
                Produk Unggulan Nifuji
              </h2>
              <p className="mt-2 text-sm sm:text-base text-dark-navy/75">
                Koleksi favorit cosplayer Bangka yang siap menemani event & photoshoot kamu.
              </p>
            </div>
            <Link to="/products" className="btn-secondary-sky text-xs px-5 py-2.5 shrink-0">
              <span>Lihat Semua Katalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onRent={onRentNow}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE NIFUJI? */}
      <section className="py-16 sm:py-20 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-soft-lavender text-dark-navy text-xs font-bold uppercase tracking-wider mb-3">
              Why Choose Us
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
              Why Choose Nifuji?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-navy/75">
              Kami hadir untuk membuat pengalaman menyewa perlengkapan cosplay di Bangka terasa nyaman, ramah, dan menyenangkan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white border border-baby-blue p-5 text-center shadow-soft-blue hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-baby-blue to-sky-primary flex items-center justify-center text-dark-navy mb-4 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-base text-dark-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-dark-navy/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. HOW TO RENT (5 TAHAPAN VISUAL) */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-baby-blue/45 to-cloud-white border-t border-baby-blue/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-sky-primary text-sky-deep text-xs font-bold uppercase tracking-wider mb-3">
              How To Rent
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
              Cara Mudah Sewa di Nifuji
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-navy/75">
              Ikuti 5 langkah mudah berikut untuk menyewa kostum, wig, atau aksesori favoritmu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {siteConfig.rentalFlowSteps.map((flow, index) => {
              const StepIcon = stepIcons[index] || Sparkles;
              return (
                <div
                  key={flow.step}
                  className="relative rounded-3xl bg-white border border-sky-primary/60 p-5 shadow-soft-blue flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sky-accent text-white font-display font-bold text-sm shadow-sm">
                      {flow.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-baby-blue/70 flex items-center justify-center text-sky-deep">
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-base text-dark-navy">{flow.title}</h3>
                  <p className="mt-2 text-xs text-dark-navy/75 leading-relaxed flex-1">
                    {flow.shortDesc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. RENTAL AREA INFORMATION */}
      <section className="py-12 sm:py-16 bg-cloud-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-4xl bg-gradient-to-r from-baby-blue via-sky-primary/45 to-soft-lavender border-2 border-sky-primary/70 p-7 sm:p-10 shadow-cloud">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-sky-deep text-xs font-bold uppercase tracking-wider shadow-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Rental Area Information</span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark-navy">
                  WE CURRENTLY SERVE BANGKA ISLAND ONLY!
                </h2>
                <p className="text-sm sm:text-base text-dark-navy/85 leading-relaxed max-w-2xl">
                  {siteConfig.rentalAreaPolicy}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 text-xs font-bold text-dark-navy border border-baby-blue">
                    📍 Pangkalpinang, Bangka Belitung
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 text-xs font-bold text-dark-navy border border-baby-blue">
                    🏝️ Khusus Area Pulau Bangka
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <BangkaMapIllustration className="w-full max-w-[260px] drop-shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. CALL TO ACTION */}
      <section className="py-16 sm:py-20 bg-cloud-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-sky-accent via-sky-primary to-baby-blue p-8 sm:p-14 text-center shadow-cloud border border-white">
            <CloudShape className="w-32 h-18 text-white/35 absolute -top-4 left-4 pointer-events-none" />
            <CloudShape className="w-36 h-20 text-white/35 absolute -bottom-6 right-4 pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
                Ready to Bring Your Favorite Character to Life?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-dark-navy/85">
                Find your dream cosplay and start your rental journey with Nifuji!
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-navy hover:bg-dark-navy/90 text-white font-semibold px-8 py-3.5 text-sm shadow-soft-blue transition-all hover:-translate-y-0.5"
                >
                  <Instagram className="w-4 h-4" />
                  <span>DM Us on Instagram</span>
                </a>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-white text-dark-navy font-semibold px-7 py-3.5 text-sm shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
