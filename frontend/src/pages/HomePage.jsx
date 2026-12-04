import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  CalendarCheck,
  ShieldCheck,
  Search,
  Star,
  ArrowRight,
  Shirt,
  CreditCard,
  MessageCircle
} from 'lucide-react';
import { apiFetch } from '../services/api';
import { CostumeCard } from '../components/CostumeCard';

export function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [cosRes, revRes] = await Promise.all([
          apiFetch('/costumes?featured=true'),
          apiFetch('/reviews/public')
        ]);
        setFeatured((cosRes.costumes || []).slice(0, 4));
        setReviews((revRes.reviews || []).slice(0, 3));
      } catch {
        // Keep graceful empty state if API/DB is offline
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const steps = [
    {
      icon: Search,
      title: '1. Pilih Kostum',
      desc: 'Cari karakter anime, game, atau VTuber favorit Anda dan periksa detail ukuran serta isi paket.'
    },
    {
      icon: CalendarCheck,
      title: '2. Cek Tanggal & Pesan',
      desc: 'Tentukan tanggal sewa & pengembalian. Sistem otomatis memeriksa stok agar tidak bentrok.'
    },
    {
      icon: CreditCard,
      title: '3. Bayar & Unggah Bukti',
      desc: 'Lakukan transfer sesuai rincian tagihan dan unggah bukti pembayaran melalui dashboard pelanggan.'
    },
    {
      icon: Shirt,
      title: '4. Ambil & Cosplay!',
      desc: 'Setelah dikonfirmasi admin, kostum siap diambil atau dikirim dalam kondisi bersih dan wangi.'
    }
  ];

  const advantages = [
    {
      icon: Sparkles,
      title: 'Kostum & Wig Terawat',
      desc: 'Setiap kostum dicuci higienis dan wig di-styling ulang sebelum diserahkan ke penyewa.'
    },
    {
      icon: CalendarCheck,
      title: 'Stok Anti Bentrok',
      desc: 'Ketersediaan unit dihitung otomatis berdasarkan rentang tanggal pesanan aktif.'
    },
    {
      icon: ShieldCheck,
      title: 'Transparan & Aman',
      desc: 'Harga sewa, isi paket, dan status verifikasi pembayaran tercatat jelas di dashboard.'
    }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(225,29,72,0.28),_transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/15 px-3.5 py-1 text-xs font-semibold text-brand-200">
              <Sparkles className="h-3.5 w-3.5" />
              Nifuji Cos Rental • Studio Kostum Cosplay
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Wujudkan Karakter Impianmu Tanpa Ribet.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Jelajahi koleksi kostum anime, game, dan VTuber siap pakai lengkap dengan wig & aksesoris.
              Cek ketersediaan tanggal event dan kelola pesananmu langsung dari satu platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
              >
                Jelajahi Katalog Kostum
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Buat Akun Pelanggan
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-800 bg-slate-800/60 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                Keunggulan Layanan
              </p>
              <div className="mt-4 space-y-4">
                {advantages.map((adv) => (
                  <div key={adv.title} className="flex items-start gap-3.5 rounded-2xl bg-slate-900/60 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                      <adv.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white">{adv.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{adv.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Costumes */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Koleksi Pilihan
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Kostum Unggulan
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
          >
            Lihat Semua Kostum
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-2xl bg-slate-200" />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((costume) => (
              <CostumeCard key={costume.id} costume={costume} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            Kostum unggulan belum tersedia atau server database belum terhubung.
          </div>
        )}
      </section>

      {/* How Rental Works */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Mudah & Terstruktur
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Cara Penyewaan di Nifuji Cos Rental
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews (from DB only) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Ulasan Terverifikasi
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Kata Pelanggan Kami
            </h2>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">“{rev.comment}”</p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-3">
                  <p className="text-sm font-bold text-slate-900">{rev.customer_name}</p>
                  <p className="text-xs text-slate-500">
                    Sewa {rev.character_name} ({rev.series_title})
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada ulasan yang ditampilkan. Ulasan akan muncul setelah pelanggan menyelesaikan penyewaan.
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-bold">Butuh Konsultasi Ukuran atau Jadwal Event?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Tim Nifuji Cos Rental siap membantu pengecekan ukuran & kesiapan kostum sebelum Anda memesan.
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            Hubungi via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
