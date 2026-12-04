import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-bold text-white">Nifuji Cos Rental</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Penyewaan kostum cosplay karakter anime, game, dan VTuber terawat dengan wig styling rapi,
            pengecekan stok otomatis sesuai tanggal event, serta pemesanan online yang transparan.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Navigasi</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Beranda</Link></li>
            <li><Link to="/catalog" className="hover:text-white">Katalog Kostum</Link></li>
            <li><Link to="/register" className="hover:text-white">Daftar Pelanggan</Link></li>
            <li><Link to="/admin/login" className="hover:text-white">Portal Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Kontak Studio</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <span>Area Layanan Bandung & Pengiriman Seluruh Indonesia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-500" />
              <span>WhatsApp: +62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-brand-500" />
              <span>Senin - Minggu, 09.00 - 20.00 WIB</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Nifuji Cos Rental. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
